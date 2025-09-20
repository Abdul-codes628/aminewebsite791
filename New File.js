import { v2 as cloudinary } from "cloudinary";
import streamifier from "streamifier";

cloudinary.config({
  cloud_name: process.env.ddtpb0q37,
  api_key: process.env.362812315393127,
  api_secret: process.env.awHEpPrpHWelE7S07T9SBuXqJZg,
});

export default async function handler(req,res){
  if(req.method !== "POST") return res.status(405).end();

  try {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const buffer = Buffer.concat(chunks);

    const stream = cloudinary.uploader.upload_stream(
      { resource_type: "video" },
      (err,result)=>{
        if(err) return res.status(500).json({error:err});
        res.status(200).json({url: result.secure_url});
      }
    );

    streamifier.createReadStream(buffer).pipe(stream);
  } catch(e){
    res.status(500).json({error:e.message});
  }
}