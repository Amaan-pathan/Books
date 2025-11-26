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

exports.getGenre = async (req,res)=>{
    try{
        const genres = await prisma.genre.findMany({
            include:{
                books:{
                    include:{book:true}
                }
            }
        })
        res.json(genres)
    }catch(error){
        res.status(500).json({error:error.message})
    }
}

exports.getGenreById = async (req,res)=>{
    try{
        const id = Number(req.params.genreId)
        const genre = await prisma.genre.findUnique({
            where:{id},
            include:{
                books:{
                    include:{book:true}
                }
            }
        })
        if (!genre) return res.status(404).json({error:"Genre not found"})
    }catch(error){
        res.status(500).json({error:error.message})
    }
}

exports.updateGenre = async (req,res)=>{
    try{
        const updatedFields = req.body
        const id = Number(req.params.genreId)
        const updatedGenre = await prisma.genre.update({
            where:{id},
            data:updatedFields
        })
        res.status(200).json(updatedGenre)
    }catch(error){
        res.status(500).json({error:error.message})
    }
}

exports.deleteGenre = async (req,res)=>{
    try{
        const genreId = Number(req.params.genreId)
        const deletedGenre = await prisma.genre.delete({
            where:{
                id:genreId
            }
        })
        res.status(201).send("deleted successfully")
    }catch(error){
        res.status(500).json({error:error.message})
    }
}