import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Ng Zorro Modules
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzListModule } from 'ng-zorro-antd/list';
import { NzInputModule } from 'ng-zorro-antd/input';

// Custom Pipes
import { SearchPipe } from '../../../shared/pipes/search.pipe';

@Component({
    standalone: true,
    selector: 'app-search',
    templateUrl: './search.component.html',
    imports: [
        CommonModule,
        FormsModule,
        RouterModule,
        // Ng Zorro
        NzLayoutModule,
        NzAvatarModule,
        NzIconModule,
        NzListModule,
        NzInputModule,
        // Custom pipes
        SearchPipe
    ]
})
export class SearchComponent {
    search: any;

    files = [
        {
            title: 'Quater Report.exl',
            desc: 'by Finance',
            icon: 'file-excel',
            color: 'ant-avatar-cyan'
        },
        {
            title: 'Documentaion.docx',
            desc: 'by Developers',
            icon: 'file-word',
            color: 'ant-avatar-blue'
        },
        {
            title: 'Recipe.txt',
            desc: 'by The Chef',
            icon: 'file-text',
            color: 'ant-avatar-purple'
        },
        {
            title: 'Project Requirement.pdf',
            desc: 'by Project Manager',
            icon: 'file-pdf',
            color: 'ant-avatar-red'
        }
    ];

    members = [
        {
            title: 'Erin Gonzales',
            desc: 'UI/UX Designer',
            img: 'assets/images/avatars/thumb-1.jpg'
        },
        {
            title: 'Darryl Day',
            desc: 'Software Engineer',
            img: 'assets/images/avatars/thumb-2.jpg'
        },
        {
            title: 'Marshall Nichols',
            desc: 'Data Analyst',
            img: 'assets/images/avatars/thumb-3.jpg'
        }
    ];

    feeds = [
        {
            title: '5 Best Handwriting Fonts',
            desc: '25 Nov 2018',
            img: 'assets/images/others/img-1.jpg'
        }
    ];
}
