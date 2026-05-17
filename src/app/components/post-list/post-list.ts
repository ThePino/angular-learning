import { Component, inject } from '@angular/core';
import { Auth as AuthService } from '../../services/auth/auth';
import { Post as PostService } from '../../services/post/post';
import { PostCreate } from '../post-create/post-create';

@Component({
  selector: 'app-post-list',
  imports: [PostCreate],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
})
export class PostList {

  authService = inject(AuthService);
  postService = inject(PostService);

}
