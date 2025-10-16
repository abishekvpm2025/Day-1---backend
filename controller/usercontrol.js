

const userControl = async (req,res) => {
    const {name,subject}=req.body
   

    console.log(res);
    
    console.log("this is ",req.body);
    if(name==="" || subject===""){
        return res.status(404).json({error:"please send the data correctly"});
        }
        try{
            const arr = [name,subject]
            // console.log(arr);
            
            return res.status(200).json({success:"ok",arr});
        }
        catch(err){

            return res.status(404).json({success:"not done",message:err.message});
        }
    
        





}

export default userControl;
