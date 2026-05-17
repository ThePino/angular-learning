import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth as AuthService } from '../../services/auth/auth';
import { Post as PostService } from '../../services/post/post';

@Component({
  selector: 'app-post-create',
  imports: [FormsModule],
  templateUrl: './post-create.html',
  styleUrl: './post-create.css',
  standalone: true,
})
export class PostCreate {

  authService = inject(AuthService);
  postService = inject(PostService);

  title: string = '';
  content: string = '';

  createPost() {
    const user = this.authService.currentUser();

    if(user) {
      this.postService.createPost({
        title: this.title,
        content: this.content,
        authorId: user.id
      }); 
    }

    this.title = '';
    this.content = '';
  }

}
