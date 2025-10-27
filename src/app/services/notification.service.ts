import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Notification } from '../models/notification.model';
import { Client, IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private apiUrl = `${environment.baseUrl}/api/v1/notifications`;
  private stompClient: Client | null = null;
  private _notifications$ = new BehaviorSubject<Notification[]>([]);
  private username: string | null = null;

  constructor(private http: HttpClient) { }

  connect(username: string) {
    if (this.stompClient) return; // tránh connect lại

    this.username = username;

    console.log("TEST CONNECT userNAME ===" + this.username);

    this.stompClient = new Client({
      webSocketFactory: () => new SockJS(`${environment.baseUrl}/ws?username=${this.username}`),
      reconnectDelay: 5000,
      debug: (msg) => console.log('[STOMP]', msg),
    });

    this.stompClient.onConnect = () => {
      console.log('✅ Connected to WebSocket');
      this.subscribeUserQueue();
    };

    this.stompClient.activate();
  }

  private subscribeUserQueue() {
    if (!this.stompClient || !this.username) return;
    this.stompClient.subscribe(`/user/queue/notifications`, (msg: IMessage) => {
      console.log('📩 Received notification:', msg.body);
      const notification = JSON.parse(msg.body);
      const list = [notification, ...this._notifications$.getValue()];
      this._notifications$.next(list);
    });
  }

  fetchNotifications(username: string): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}?username=${username}`).pipe(
      tap((data) => this._notifications$.next(data))
    );
  }


  get notifications$(): Observable<Notification[]> {
    return this._notifications$.asObservable();
  }

  markAsRead(id: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}/read`, {}).pipe(
      tap(() => {
        const updated = this._notifications$.getValue().map(n =>
          n.id === id ? { ...n, isRead: true } : n
        );
        this._notifications$.next(updated);
      })
    );
  }

  markAllAsRead(): Observable<any> {
    return this.http.patch(`${this.apiUrl}/read-all`, {}).pipe(
      tap(() => {
        const updated = this._notifications$.getValue().map(n => ({ ...n, isRead: true }));
        this._notifications$.next(updated);
      })
    );
  }
}
