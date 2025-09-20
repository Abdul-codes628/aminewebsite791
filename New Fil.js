import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.ddtpb0q37,
  api_key: process.env.362812315393127,
  api_secret: process.env.awHEpPrpHWelE7S07T9SBuXqJZg,
});

export default async function handler(req,res){
  try {
    const result = await cloudinary.search
      .expression("resource_type:video")
      .sort_by("created_at","desc")
      .max_results(20)
      .execute();

    res.status(200).json(result.resources.map(v=>v.secure_url));
  } catch(e){
    res.status(500).json({error:e.message});
  }
}