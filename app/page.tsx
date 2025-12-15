'use client';

import React, { useState } from 'react';
import { Heart, Sparkles, Send, Copy, Check, Video, Lock, LogOut, Eye, EyeOff } from 'lucide-react';

const NICHES = [
  'Grandma',
  'Grandson',
  'Granddaughter',
  'Grandkids',
  'Heartfelt Loving',
  'Love',
  'Autism',
  'Husband',
  'Wife',
  'Husband & Wife Relationship'
];

export default function FiyxerQuoteGenerator() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  const [selectedNiche, setSelectedNiche] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [generatedQuote, setGeneratedQuote] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [generatedQuotes, setGeneratedQuotes] = useState(new Set());

  const [videoPrompt, setVideoPrompt] = useState('');
  const [generatedVideoPrompt, setGeneratedVideoPrompt] = useState('');
  const [videoLoading, setVideoLoading] = useState(false);
  const [videoCopied, setVideoCopied] = useState(false);

  const handleLogin = () => {
    const correctUsername = 'fiyxer';
    const correctPassword = 'FiyxerDeveloper';
    
    if (username === correctUsername && password === correctPassword) {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Invalid username or password!');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
  };

  const generateQuote = async () => {
    if (!selectedNiche && !customPrompt) {
      alert('Please select a niche or enter a custom prompt');
      return;
    }

    setLoading(true);
    setGeneratedQuote('');

    const prompt = customPrompt || selectedNiche;
    
    const systemPrompt = `You are an emotional quote writer who creates deeply heartfelt, inspirational quotes for families. 

Write TWO versions of quotes for: "${prompt}"

VERSION 1 - SHORT QUOTE (2 paragraphs):
- Very brief and sweet
- Only 2 short paragraphs
- Perfect for quick social media posts
- Easy to read and share

VERSION 2 - MEDIUM QUOTE (3-4 paragraphs):
- Emotional and touching
- 3-4 medium-length paragraphs
- More depth than short version
- Not too long, just right for reading

BOTH VERSIONS MUST:
- Write in a soft, emotional, heart-touching style
- Make it deeply inspirational and uplifting
- Keep it family-friendly
- Perfect for social media (Facebook, Instagram)
- Write as if a loving family member is speaking from the heart
- Use natural, human-like language
- Start with "To My [relationship]" format when appropriate
- End with a loving closing like "With all my heart", "Forever yours", "Always and forever"

NOW GENERATE BOTH VERSIONS:

🌸 SHORT VERSION:
[Write 2 short paragraphs only]

💝 MEDIUM VERSION:
[Write 3-4 medium paragraphs - not too long]

Make every quote COMPLETELY ORIGINAL and never repeat phrases.`;

    try {
      const response = await fetch('/api/generate-quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: systemPrompt,
          temperature: 1.0
        })
      });

      const data = await response.json();
      
      if (data.error) {
        setGeneratedQuote('Error: ' + data.error);
        return;
      }
      
      if (data.quote) {
        let quote = data.quote.trim();
        
        if (generatedQuotes.has(quote)) {
          generateQuote();
          return;
        }
        
        setGeneratedQuotes(prev => new Set([...prev, quote]));
        setGeneratedQuote(quote);
      }
    } catch (error) {
      console.error('Error:', error);
      setGeneratedQuote('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const generateVideoPrompt = async () => {
    if (!videoPrompt) {
      alert('Please enter a video idea or caption theme');
      return;
    }

    setVideoLoading(true);
    setGeneratedVideoPrompt('');

    const systemPrompt = `You are a professional cinematic video prompt creator specializing in emotional AI video generation for Facebook Reels and Instagram.

Create a CONCISE, cinematic video generation prompt for: "${videoPrompt}"

CRITICAL REQUIREMENTS:
- Write SHORT, CLEAR prompts (3-5 sentences maximum)
- Focus on KEY VISUAL ELEMENTS only
- Include: main subjects, colors, lighting, mood
- Technical specs: 8K, vertical 9:16, no text
- Use specific atmospheric elements (fireflies, particles, glows)
- Keep it simple but emotionally powerful

NOW GENERATE A SHORT PROMPT (maximum 4-5 sentences):
Based on: "${videoPrompt}"

FORMAT:
🎬 VIDEO PROMPT:
[Your concise, clear prompt - 3-5 sentences only]

📝 TEXT OVERLAY:
[Short emotional caption]

🎨 COLORS:
[Main colors used]

✨ MOOD:
[Emotional atmosphere]`;

    try {
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: systemPrompt,
          temperature: 1.0
        })
      });

      const data = await response.json();
      
      if (data.error) {
        setGeneratedVideoPrompt('Error: ' + data.error);
        return;
      }
      
      if (data.videoPrompt) {
        setGeneratedVideoPrompt(data.videoPrompt.trim());
      }
    } catch (error) {
      console.error('Error:', error);
      setGeneratedVideoPrompt('Something went wrong. Please try again.');
    } finally {
      setVideoLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedQuote);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyVideoPrompt = () => {
    navigator.clipboard.writeText(generatedVideoPrompt);
    setVideoCopied(true);
    setTimeout(() => setVideoCopied(false), 2000);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-red-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <Lock className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
              FIYXER
            </h1>
            <p className="text-gray-600">Login to access the platform</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') handleLogin();
                }}
                className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') handleLogin();
                  }}
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none transition-colors pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="bg-red-50 border-2 border-red-300 text-red-700 px-4 py-3 rounded-lg text-sm font-medium text-center animate-pulse">
                ❌ {loginError}
              </div>
            )}

            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              Login to FIYXER
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 md:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-1.5 md:p-2 rounded-lg md:rounded-xl">
                <Heart className="w-6 h-6 md:w-8 md:h-8 text-white" fill="white" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                FIYXER
              </h1>
            </div>
            <div className="flex items-center gap-2 md:gap-4">
              <div className="hidden sm:flex items-center gap-2 text-purple-600">
                <Sparkles className="w-4 h-4 md:w-5 md:h-5" />
                <span className="text-xs md:text-sm font-medium">AI Quote Generator</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1.5 md:py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors text-xs md:text-base"
              >
                <LogOut className="w-3 h-3 md:w-4 md:h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-3 md:px-4 py-4 md:py-8">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-3 md:mb-4 px-2">
            Create Heartfelt Quotes That Touch Souls
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Generate emotional, inspirational quotes for your loved ones.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 mb-8 md:mb-12">
          <div className="bg-white rounded-xl md:rounded-2xl shadow-xl p-4 md:p-8 space-y-4 md:space-y-6">
            <div>
              <label className="block text-base md:text-lg font-semibold text-gray-800 mb-2 md:mb-3">
                Select a Niche
              </label>
              <div className="grid grid-cols-2 gap-2 md:gap-3">
                {NICHES.map((niche) => (
                  <button
                    key={niche}
                    onClick={() => {
                      setSelectedNiche(niche);
                      setCustomPrompt('');
                    }}
                    className={`p-2 md:p-3 rounded-lg md:rounded-xl text-xs md:text-base font-medium transition-all duration-300 ${
                      selectedNiche === niche
                        ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {niche}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-xs md:text-sm">
                <span className="px-4 bg-white text-gray-500 font-medium">OR</span>
              </div>
            </div>

            <div>
              <label className="block text-base md:text-lg font-semibold text-gray-800 mb-2 md:mb-3">
                Custom Prompt
              </label>
              <input
                type="text"
                value={customPrompt}
                onChange={(e) => {
                  setCustomPrompt(e.target.value);
                  setSelectedNiche('');
                }}
                placeholder="E.g., To My Granddaughter..."
                className="w-full p-3 md:p-4 border-2 border-gray-200 rounded-lg md:rounded-xl focus:border-purple-500 focus:outline-none transition-colors text-sm md:text-base"
              />
            </div>

            <button
              onClick={generateQuote}
              disabled={loading}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-3 md:py-4 rounded-lg md:rounded-xl hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 md:w-5 md:h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 md:w-5 md:h-5" />
                  Generate Quote
                </>
              )}
            </button>
          </div>

          <div className="bg-white rounded-xl md:rounded-2xl shadow-xl p-4 md:p-8">
            <div className="flex items-center justify-between mb-3 md:mb-4">
              <h3 className="text-lg md:text-xl font-bold text-gray-800">Your Quote</h3>
              {generatedQuote && (
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors text-xs md:text-sm"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 md:w-4 md:h-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 md:w-4 md:h-4" />
                      Copy
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="min-h-[300px] md:min-h-[400px] bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg md:rounded-xl p-4 md:p-6 flex items-center justify-center">
              {loading ? (
                <div className="text-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-3 md:mb-4"></div>
                  <p className="text-gray-600 font-medium text-sm md:text-base">Creating something beautiful...</p>
                </div>
              ) : generatedQuote ? (
                <div className="w-full">
                  <div className="bg-white rounded-lg p-4 md:p-6 shadow-md max-h-[400px] md:max-h-[500px] overflow-y-auto">
                    <p className="text-gray-800 leading-relaxed whitespace-pre-line text-center italic text-sm md:text-base">
                      {generatedQuote}
                    </p>
                  </div>
                  <div className="mt-3 md:mt-4 flex items-center justify-center gap-2 text-purple-600">
                    <Heart className="w-3 h-3 md:w-4 md:h-4" fill="currentColor" />
                    <span className="text-xs md:text-sm font-medium">Made with love by FIYXER</span>
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-400">
                  <Heart className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 opacity-50" />
                  <p className="text-base md:text-lg font-medium">Your heartfelt quote will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900 rounded-2xl md:rounded-3xl shadow-2xl p-4 md:p-8 lg:p-12 mb-8 md:mb-12">
          <div className="text-center mb-6 md:mb-8">
            <div className="flex items-center justify-center gap-2 md:gap-3 mb-3 md:mb-4">
              <Video className="w-8 h-8 md:w-10 md:h-10 text-pink-400" />
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">
                Facebook Reels Video Prompt Generator
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
            <div className="space-y-4 md:space-y-6">
              <div>
                <label className="block text-base md:text-lg font-semibold text-white mb-2 md:mb-3">
                  Video Idea / Caption Theme
                </label>
                <textarea
                  value={videoPrompt}
                  onChange={(e) => setVideoPrompt(e.target.value)}
                  placeholder="E.g., A touching video about grandmother's love..."
                  rows={6}
                  className="w-full p-3 md:p-4 bg-gray-800 border-2 border-gray-700 rounded-lg md:rounded-xl text-white placeholder-gray-400 focus:border-pink-500 focus:outline-none transition-colors text-sm md:text-base"
                />
              </div>

              <button
                onClick={generateVideoPrompt}
                disabled={videoLoading}
                className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-bold py-3 md:py-4 rounded-lg md:rounded-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
              >
                {videoLoading ? (
                  <>
                    <div className="w-4 h-4 md:w-5 md:h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                    Creating...
                  </>
                ) : (
                  <>
                    <Video className="w-4 h-4 md:w-5 md:h-5" />
                    Generate Video Prompt
                  </>
                )}
              </button>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3 md:mb-4">
                <h3 className="text-lg md:text-xl font-bold text-white">Video Prompt</h3>
                {generatedVideoPrompt && (
                  <button
                    onClick={copyVideoPrompt}
                    className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors text-xs md:text-sm"
                  >
                    {videoCopied ? (
                      <>
                        <Check className="w-3 h-3 md:w-4 md:h-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 md:w-4 md:h-4" />
                        Copy
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="min-h-[300px] md:min-h-[400px] bg-gray-800 rounded-lg md:rounded-xl p-4 md:p-6 border-2 border-gray-700 overflow-y-auto max-h-[400px] md:max-h-[500px]">
                {videoLoading ? (
                  <div className="text-center h-full flex flex-col items-center justify-center">
                    <div className="w-12 h-12 md:w-16 md:h-16 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin mx-auto mb-3 md:mb-4"></div>
                    <p className="text-gray-300 font-medium text-sm md:text-base">Crafting your video prompt...</p>
                  </div>
                ) : generatedVideoPrompt ? (
                  <div className="text-gray-100 leading-relaxed whitespace-pre-line text-sm md:text-base">
                    {generatedVideoPrompt}
                  </div>
                ) : (
                  <div className="text-center text-gray-500 h-full flex flex-col items-center justify-center">
                    <Video className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 md:mb-4 opacity-50" />
                    <p className="text-base md:text-lg font-medium">Your video prompt will appear here</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {[
            { icon: '💝', title: 'Deeply Emotional', desc: 'Every quote touches the heart' },
            { icon: '✨', title: 'Always Unique', desc: 'Never the same quote twice' },
            { icon: '🌟', title: 'Viral Ready', desc: 'Perfect for social media sharing' }
          ].map((feature, i) => (
            <div key={i} className="bg-white rounded-xl p-4 md:p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="text-3xl md:text-4xl mb-2 md:mb-3">{feature.icon}</div>
              <h4 className="font-bold text-gray-800 mb-1 md:mb-2 text-sm md:text-base">{feature.title}</h4>
              <p className="text-gray-600 text-xs md:text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="mt-8 md:mt-16 py-4 md:py-8 bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-600">
          <p className="font-medium text-sm md:text-base">© 2024 FIYXER - Creating Heartfelt Moments</p>
          <p className="text-xs md:text-sm mt-1 md:mt-2">Powered by FIYXER • Made with Love</p>
        </div>
      </footer>
    </div>
  );
}