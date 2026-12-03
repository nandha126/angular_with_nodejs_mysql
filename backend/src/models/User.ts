import { Table, Column, Model, HasMany } from 'sequelize-typescript';
import { Post } from './Post';
import { Comment } from './Comment';
import { Token } from './Token';

@Table
export class User extends Model {
  @Column({
    allowNull: false
  })
  name: string = '';

  @Column({
    unique: true,
    allowNull: false
  })
  email: string = '';

  @Column({
    allowNull: false
  })
  password: string = '';

  @HasMany(() => Post)
  posts: Post[] = []
  
  
  @HasMany(() => Comment)
  comments: Comment[] = []


  @HasMany(() => Token)
    tokens: Token[] = []

}


// const user = await User.findByPk(userId);

// const posts=  await Post.findAll({
//     where: {
//         userId: user.id
//     }
// })

// const user =await User.findByPk(userId, {
//     include: [Post]
// })