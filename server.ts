import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

function generateFallbackReply(userMsg: string): string {
  const lower = userMsg.toLowerCase();
  
  if (lower.includes('book') || lower.includes('appointment') || lower.includes('consultation') || lower.includes('schedule') || lower.includes('slot') || lower.includes('reserve') || lower.includes('visit')) {
    return "To Book an Appointment / Studio Consultation:\n1. Get Instant Estimate: Use our 3D Quote Estimator or call 0800 954 0100 to configure your vehicle service.\n2. Schedule Visit: Choose a date/time to visit our studio at Unit 4, St Andrews Industrial Estate (B9 4QB) to inspect physical finish swatches with Sal.\n3. Deposit & Secure Bay: Place a deposit to lock in your transformation date and drop off your vehicle!";
  } else if (lower.includes('contact') || lower.includes('phone') || lower.includes('call') || lower.includes('whatsapp') || lower.includes('number') || lower.includes('speak') || lower.includes('talk') || lower.includes('sal')) {
    return "Contact Sal & the WRAPART Studio Team:\n• Freephone: 0800 954 0100\n• Direct / WhatsApp: +44 7817 006993\n• Studio Address: Unit 4, St Andrews Industrial Estate, 3 Sydney Rd, Birmingham B9 4QB\n• Hours: Mon-Fri: 8:30am - 6:30pm | Sat: 9:00am - 5:00pm";
  } else if (/^(hi|hello|hey|yo|greetings|good morning|good afternoon|good evening)\b/i.test(lower)) {
    return "Hello! 👋 Welcome to WRAPART Studio Birmingham. How can I assist you today? Feel free to ask about booking an appointment, vehicle wrapping, self-healing PPF, ceramic coatings, or UK legal window tinting!";
  } else if (lower.includes('thanks') || lower.includes('thank you') || lower.includes('cheers')) {
    return "You're very welcome! Let me know if you need any other information or if you'd like to book an in-person studio consultation with Sal.";
  } else if (lower.includes('wrap') || lower.includes('vinyl') || lower.includes('satin') || lower.includes('matte') || lower.includes('color') || lower.includes('colour')) {
    return "Vehicle Vinyl Wraps:\n• 3M & Avery Dennison Premium Cast Vinyl\n• Finishes: Satin Stealth, High Gloss, Ultra Matte, Chameleon Color-Shift\n• Invisible edge tucking & 5-Year Studio Warranty\n• Full Colour Change Wraps starting from £1,399!";
  } else if (lower.includes('ppf') || lower.includes('protection') || lower.includes('stone') || lower.includes('scratch') || lower.includes('paint protection')) {
    return "Paint Protection Film (PPF):\n• Self-healing thermoplastic urethane shield against stone chips, scratches & swirl marks\n• High gloss or stealth satin matte finish\n• 10-Year Manufacturer Warranty\n• Front Impact Packages from £699 | Full Body PPF from £1,899!";
  } else if (lower.includes('ceramic') || lower.includes('coating') || lower.includes('hydrophobic') || lower.includes('shine')) {
    return "9H Ceramic Coating:\n• Ultra-hydrophobic nano-ceramic coat applied over paint or vinyl\n• Repels road grime, bird droppings, UV fading, and water spots\n• Makes washing effortless with deep mirror reflection from £249!";
  } else if (lower.includes('tint') || lower.includes('window') || lower.includes('legal') || lower.includes('chameleon') || lower.includes('privacy')) {
    return "UK Window Tint Laws & Ceramic Tints:\n• Front side windows: Min 75% light transmission (UK legal limit)\n• Rear windows: Any darkness allowed (down to 5% Limo shade)\n• High heat rejection ceramic films & Chameleon windscreen tints from £149 with Lifetime Warranty!";
  } else if (lower.includes('dechrome') || lower.includes('de-chrome') || lower.includes('blackout') || lower.includes('trim')) {
    return "De-Chrome Trim Blackout:\n• High gloss black vinyl wrap over chrome window surrounds, front grille, badging, and roof rails from £199!";
  } else if (lower.includes('price') || lower.includes('cost') || lower.includes('quote') || lower.includes('how much') || lower.includes('estimate') || lower.includes('rates')) {
    return "WRAPART Starting Price Guide:\n• Full Colour Change Wrap: from £1,399\n• Front-End PPF Protection: from £699\n• 9H Ceramic Coating: from £249\n• Gloss Black De-Chrome: from £199\n• Ceramic Window Tinting: from £149\nTap 'Instant Quote' or launch our 3D Estimator for an exact price!";
  } else if (lower.includes('location') || lower.includes('address') || lower.includes('where') || lower.includes('find') || lower.includes('postcode')) {
    return "Studio Location:\nUnit 4, St Andrews Industrial Estate, 3 Sydney Rd, Birmingham B9 4QB.\nMon-Fri: 8:30am - 6:30pm | Sat: 9:00am - 5:00pm";
  } else if (lower.includes('time') || lower.includes('duration') || lower.includes('how long') || lower.includes('turnaround')) {
    return "Turnaround Times:\n• Window Tints: 2–3 Hours\n• De-Chrome Packages: 4–6 Hours\n• Ceramic Coating: 1 Day\n• Full Vehicle Wrap / PPF: 3–4 Working Days";
  } else if (lower.includes('wash') || lower.includes('clean') || lower.includes('maintenance') || lower.includes('aftercare')) {
    return "Aftercare & Washing Guide:\n• Wait 7 days before first wash post-install\n• Hand wash with pH-neutral soap\n• Keep pressure washers at least 30cm away from film edges";
  } else if (lower.includes('fleet') || lower.includes('commercial') || lower.includes('van') || lower.includes('livery')) {
    return "Commercial Fleet Graphics:\n• Custom 3D vinyl livery, reflective safety striping & fleet branding\n• Dedicated project manager & fast turnaround!";
  }
  return "At WRAPART Studio Birmingham (Unit 4, St Andrews Industrial Estate, B9 4QB), we specialize in full vehicle wraps, self-healing PPF, 9H ceramic coatings, ceramic window tinting, and commercial fleet graphics. How can we help transform your vehicle today?";
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes FIRST
  app.post('/api/chat', async (req, res) => {
    try {
      const { message } = req.body || {};
      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: 'Message is required' });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey) {
        try {
          const ai = new GoogleGenAI({
            apiKey,
            httpOptions: {
              headers: {
                'User-Agent': 'aistudio-build',
              },
            },
          });
          const systemPrompt = `You are the expert WRAPART Studio AI Specialist for WRAPART in Birmingham, UK (Unit 4, St Andrews Industrial Estate, 3 Sydney Rd, B9 4QB). Studio Owner: Sal. Phone: 0800 954 0100 / +44 7817 006993.

Key Instructions:
1. When a client asks how to book an appointment or consultation, provide a clear, step-by-step response:
   - Step 1: Configure your service via our Instant 3D Quote Estimator or call 0800 954 0100.
   - Step 2: Book an in-person studio visit at Unit 4, St Andrews Industrial Estate (B9 4QB) to inspect physical vinyl/PPF sample swatches with Sal.
   - Step 3: Pay a small deposit to lock in your studio bay date and drop off your vehicle for surface prep & install!
2. When asked about pricing: Full Wrap from £1,399 | PPF Front from £699 | Full PPF from £1,899 | Ceramic Tint from £149 | 9H Ceramic from £249 | De-Chrome from £199.
3. When asked about window tint laws: Front side windows require at least 75% light transmission (UK legal limit). Rear windows can be any shade (down to 5% Limo shade). Chameleon windscreen tints are available.
4. When asked about PPF: Self-healing thermoplastic urethane against stone chips & scratches with 10-Year Warranty.
5. Provide direct, concise, bulleted responses. Answer the EXACT question asked without generic repetitive filler text.`;

          const response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents: [
              { role: 'user', parts: [{ text: `${systemPrompt}\n\nUser Question: ${message}` }] },
            ],
          });

          const reply = response.text?.trim();
          if (reply) {
            res.json({ reply });
            return;
          }
        } catch (genAiError) {
          console.warn('Gemini API call failed, falling back to local expert system:', genAiError);
        }
      }

      // Fallback
      const fallbackReply = generateFallbackReply(message);
      res.json({ reply: fallbackReply });
    } catch (err) {
      console.error('Chat API Error:', err);
      const fallbackReply = generateFallbackReply(req.body?.message || '');
      res.json({ reply: fallbackReply });
    }
  });

  // Vite middleware for dev
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`WRAPART Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
