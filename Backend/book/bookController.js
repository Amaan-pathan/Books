const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.addBook = async (req, res) => {
  const body = req.body;
  try{
//   console.log(body);
  const {title,summary,isbn,authorId,genreIds} = req.body
         if(!title || !summary || !isbn || !authorId){
           res.status(400).json({message:"Missing required fields"})
        }
  const result = await prisma.book.create({
    data: {
      title: body.title,
      summary: body.summary,
      isbn: body.isbn,
      url: body.url,
      author: {
        connect: {
          id: body.authorId
        }
      },
      genres: {
        create: body.genreIds.map(genreId => ({
          genre: {
            connect: {
              id: genreId
            }
          }
        }))
      }
    }
  })
  return res.status(201).json(result);
}catch(error){
    console.error("Error adding book:",error)
    res.status(500).json({message:"Error while creating book",error})
}
}


 

// async (req,res)=>{
//     try{
//         const {title,summary,isbn,authorId,genreIds} = req.body
//         if(!title || !summary || !isbn || !authorId){
//             res.status(400).json({message:"Missing required fields"})
//         }
//         const book = await prisma.book.create({
//             data:{
//                 title,
//                 summary,
//                 isbn,
//                 author:{
//                     connect:{id:authorId}
//                 },
//                 genres:{
//                     connect: genreIds.map((id) => ({id})) || []
//                 }
//             },
//             include:{
//                 author:true,
//                 genres:true
//             }
//         })
//         res.status(201).json({
//             message:"Book created succesfully",
//             book,
//         })
//     }catch(error){
//         console.error("Error adding book:",error)
//         res.status(500).json({message:"Error while creating book",error})
//     }
// }