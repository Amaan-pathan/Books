const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.addGenre = async (req,res)=>{
    try{
        const {name} = req.body
        const genre = await prisma.genre.create({
            data:{
                name,
                url:`/catalog/genre/${name.toLowerCase().replace(/\s+/g, "-")}`,
            }
        })
        res.json(genre)
    }catch(error){
        res.status(500).json({error:error.message})
    }
}

