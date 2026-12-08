"use client";

import { motion } from "framer-motion";
import { Headphones, ArrowLeft, Mail, HelpCircle, FileText, Shield } from "lucide-react";
import Link from "next/link";
import { useAudioPlayer } from "@/contexts/audio-player-context";

export default function SupportPage() {
  const { isPlayerOpen } = useAudioPlayer();
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className={`min-h-screen pb-16 ${isPlayerOpen ? 'lg:mr-[320px]' : ''}`}>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="mb-16"
        >
          <motion.div variants={itemVariants}>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-12"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              Back to home
            </Link>
          </motion.div>

          
          <motion.h1 
            variants={itemVariants}
            className="font-serif text-5xl font-normal tracking-tight text-foreground mb-6"
          >
            Support
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            className="max-w-2xl text-lg text-muted-foreground leading-relaxed"
          >
            Need help with your documents or have a technical question? Write in and we'll get back to you.
          </motion.p>
        </motion.div>

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="grid gap-8 mb-20"
        >
          <motion.section 
            variants={itemVariants}
            className="glass rounded-2xl p-8 sm:p-12"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Mail className="h-[18px] w-[18px] text-muted-foreground" strokeWidth={1.5} />
                <h2 className="text-xl font-medium tracking-tight">Email support</h2>
              </div>
              
              <p className="text-base text-muted-foreground mb-8 max-w-xl leading-relaxed">
                For account inquiries, technical issues, or partnership opportunities, reach out to our support team. We're committed to answering all requests within 24 hours.
              </p>

              <a
                href="mailto:haldar.saumili843@gmail.com"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-[background-color,transform] hover:bg-primary/90 active:scale-[0.98] w-full sm:w-auto break-all sm:break-normal"
              >
                haldar.saumili843@gmail.com
              </a>
            </div>
          </motion.section>

          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-xl font-medium tracking-tight">Common questions</h2>
            
            <div className="grid gap-4 md:grid-cols-2">
              <FAQItem 
                icon={<FileText className="h-[18px] w-[18px]" strokeWidth={1.5} />}
                question="What file types can I upload?"
                answer="Lysn is optimized for high-fidelity PDF processing. We support digital exports and scanned documents via advanced OCR."
              />
              <FAQItem 
                icon={<Shield className="h-[18px] w-[18px]" strokeWidth={1.5} />}
                question="Is my data secure?"
                answer="Enterprise-grade encryption protecting your data at rest and in transit. Your privacy is baked into our architecture."
              />
              <FAQItem 
                icon={<HelpCircle className="h-[18px] w-[18px]" strokeWidth={1.5} />}
                question="How do I reset my password?"
                answer="You can reset your password from the login screen. We'll send a secure link to your registered email address."
              />
              <FAQItem 
                icon={<Headphones className="h-[18px] w-[18px]" strokeWidth={1.5} />}
                question="Do you offer integrations?"
                answer="We offer API access for enterprise partners. Contact us via email for documentation and custom pricing."
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function FAQItem({ icon, question, answer }: { icon: React.ReactNode; question: string; answer: string }) {
  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center gap-3 text-foreground font-medium mb-2">
        <span className="text-muted-foreground">{icon}</span>
        {question}
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed pl-8">
        {answer}
      </p>
    </div>
  );
}
