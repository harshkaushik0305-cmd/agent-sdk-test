export const healthCheck = async (req: any, res: any) => {
    try{
        res.status(200).json({message: "Server is healthy"});
    }catch(error){
        res.status(500).json({message: "Internal Server Error"});
    }
}