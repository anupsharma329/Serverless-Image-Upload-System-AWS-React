import React, { useState } from "react";
import axios from "axios";

const S3Uploader = () => {
  const [file, setFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a file");

    try {
      // ✅ STEP 1: Get pre-signed URL from your Lambda endpoint
      const res = await axios.post("https://egqg40twuk.execute-api.us-east-1.amazonaws.com/d-api/generatePresignedUrl/upload", {
        filename: file.name,
        contentType: file.type
      });

      const { url } = res.data;

      // ✅ STEP 2: Upload file directly to S3 using the pre-signed URL
      await axios.put(url, file, {
        headers: {
          "Content-Type": file.type
        }
      });

      setUploadStatus("✅ Upload Successful!");
    } catch (err) {
      console.error(err);
      setUploadStatus("❌ Upload Failed!");
    }
  };

  return (
    <div>
      <h2>Upload Image to S3</h2>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>
      <p>{uploadStatus}</p>
    </div>
  );
};

export default S3Uploader;
