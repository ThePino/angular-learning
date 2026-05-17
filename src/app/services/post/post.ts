import { Injectable, signal } from '@angular/core';
import { Post as PostModel, PostRequest } from '../../models/app.models';

@Injectable({
  providedIn: 'root',
})
export class Post {

  posts = signal<PostModel[]>([]);

  createPost(post: PostRequest) {
    const currentPosts = this.posts();
    this.posts.set([...currentPosts, {
      ...post,
      authorId: post.authorId,
      likes: [],
      id: this.getNextId()
    }]);
  }


  getPosts(){
    return this.posts();
  }


  likePost(postId: number, userId: string) {
    this.posts.update(currentPosts => 
      currentPosts.map(post => {
        // Troviamo il post giusto e verifichiamo che l'ID utente NON sia già nell'array
        if (post.id === postId && !post.likes.includes(userId)) {
          return { 
            ...post, 
            // Creiamo una NUOVA scatola per i like, copiando i vecchi e aggiungendo il nuovo userId
            likes: [...post.likes, userId] 
          };
        }
        // Se non è il post giusto o se l'utente ha già messo like, restituiamo il post inalterato
        return post;
      })
    );
  } 

  deletePost(postId: number) {
    // Filtriamo l'array tenendo solo i post che NON hanno l'id che vogliamo eliminare
    this.posts.update(currentPosts => currentPosts.filter(post => post.id !== postId));
  }

  private getNextId(): number {
    return this.posts().map(p  => p.id).reduce((maxId, id) => Math.max(maxId,  id), 0) + 1;
  }
}
