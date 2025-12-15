import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { prompt, temperature } = await request.json();

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: temperature || 1.0,
        max_tokens: 1500,
      })
    });

    const data = await response.json();
    
    if (data.choices && data.choices[0]) {
      return NextResponse.json({ 
        videoPrompt: data.choices[0].message.content 
      });
    }

    return NextResponse.json({ 
      error: 'No response generated' 
    }, { status: 500 });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ 
      error: 'Failed to generate video prompt' 
    }, { status: 500 });
  }
}