const API_KEY = "AIzaSyAWYREUJcGZm-cZtQYXm9p1BKPm2-wFrjg";

const generate = async (type) => {
  const input = document.getElementById("inputText").value.trim();
  const output = document.getElementById("output");
  const loading = document.getElementById("loading");

  loading.classList.remove("hidden");
  output.innerText = "";

  let prompt = "";
 
  if (type === "ask") {
    prompt = `\n${input}Answer in a simple way.`;
  } 
  else if (type === "summary") {
    prompt = `Summarize this in simple words:\n${input}`;
  } 
  else if (type === "idea") {
    prompt = `Give 2 ideas about:\n${input}`;
  } 
  else if (type === "defination") {
    prompt = `two precise and clear defination of :\n${input}`;
  }



  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            {  
              parts: [{ text: prompt }]
            }
          ]
        })
      }
    ); 
  
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    
    const data = await response.json();
    console.log(data);

    const result =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||  "No response from AI";

    output.innerText = result;
 
  } catch (error) {
    console.error(error);
    output.innerText = "Something went wrong ❌";
  }

  loading.classList.add("hidden");
};