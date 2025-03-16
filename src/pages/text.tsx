// import React, { useState } from "react";

// const FileProcessor = () => {
//   const [fileContent, setFileContent] = useState("");
//   const [wordCount, setWordCount] = useState(0);

//   const handleFileUpload = (event) => {
//     const file = event.target.files[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.readAsText(file);

//     reader.onload = () => {
//       const content = reader.result;
//       setFileContent(content);

//       // Compute word count
//       const words = content.split(/\s+/).filter((word) => word.length > 0);
//       setWordCount(words.length);
//     };

//     reader.onerror = () => {
//       console.error("Error reading file");
//     };
//   };

//   return (
//     <div>
//       <input type="file" accept=".csv" onChange={handleFileUpload} />
//       <h3>Word Count: {wordCount}</h3>
//       <pre>{fileContent}</pre>
//     </div>
//   );
// };

// export default FileProcessor;
