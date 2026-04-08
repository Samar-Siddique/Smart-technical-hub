import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe, Terminal, Code, Cpu, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Contact = () => {
  const { toast } = useToast();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Create mailto link with form data
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoLink = `mailto:info@smarttechnicalhub.com?subject=${subject}&body=${body}`;

    // Open email client
    window.location.href = mailtoLink;

    // Show success message
    toast({
      title: "System Notification",
      description: "Opening default mail client...",
      variant: "default",
    });

    // Reset form
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Protocol",
      content: "info@smarttechnicalhub.com",
      link: "mailto:info@smarttechnicalhub.com",
      tag: "SMTP",
      description: "Direct digital correspondence."
    },
    {
      icon: Phone,
      title: "Voice Channel",
      content: "+971 56 708 0846",
      link: "tel:+971567080846",
      tag: "VOIP",
      description: "Immediate voice assistance."
    },
    {
      icon: MapPin,
      title: "Physical Node",
      content: "Amber Gem Tower, Ajman",
      link: "#map",
      tag: "GEO",
      description: "Visit our headquarters."
    }
  ];

  const faqs = [
    {
      question: "How do I enroll in a course?",
      answer: "Simply browse our courses, select the one you're interested in, and click 'Enroll Now'. You'll get instant access to all course materials upon registration."
    },
    {
      question: "Do you offer refunds?",
      answer: "Yes, we offer a 30-day money-back guarantee if you're not satisfied with your course. We believe in the quality of our education."
    },
    {
      question: "Can I access courses on mobile devices?",
      answer: "Absolutely! Our platform is fully responsive and works seamlessly on all devices, allowing you to learn on the go."
    },
    {
      question: "Do you provide certificates upon completion?",
      answer: "Yes, all our courses come with a verified certificate of completion that you can share on your LinkedIn profile and resume."
    }
  ];

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30">
      <Header />

      {/* Hero Section - Developer Arts Style */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Tech Background Grid */}
        <div className="absolute inset-0 z-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}>
        </div>

        {/* Floating Code Elements */}
        <div className="absolute top-20 right-10 opacity-10 hidden lg:block font-mono text-sm">
          <div className="text-primary">{'<Connection>'}</div>
          <div className="pl-4">{'status: "listening"'}</div>
          <div className="pl-4">{'port: 443'}</div>
          <div className="text-primary">{'</Connection>'}</div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-8 border border-primary/20">
              <Terminal size={16} />
              <span className="text-sm font-medium font-mono">EST. CONNECTION // OPEN_CHANNEL</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold mb-8 tracking-tight">
              Initialize <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Communication</span>
            </h1>

            <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Ready to engineer your future? <span className="text-foreground font-medium">Connect with us</span> to discuss your project, training needs, or consultancy requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards - Tech Style */}
      <section className="relative z-20 -mt-12 mb-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.link}
                className="group bg-background/80 backdrop-blur-md border border-border/50 p-1 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="bg-card/50 rounded-xl p-6 h-full flex flex-col relative overflow-hidden">

                  <div className="mb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">{info.title}</h3>
                  </div>

                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-secondary rounded text-muted-foreground group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                        {info.tag}
                      </span>
                    </div>
                    <p className="text-foreground font-medium mb-1">{info.content}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {info.description}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute right-0 top-0 w-full h-full bg-secondary/30 skew-y-3 transform origin-top-right z-0"></div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Contact Form - Simple & Clean */}
            <div className="order-2 lg:order-1">
              <div className="rounded-xl overflow-hidden shadow-2xl border border-border bg-card relative">
                <div className="p-8 md:p-10">
                  <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2 text-foreground">Send Message</h2>
                    <p className="text-muted-foreground">Fill out the form below to transmit your inquiry.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-bold text-foreground">Full Name</label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          className="bg-background/50 border-border/50 focus:border-primary/50 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-bold text-foreground">Email Address</label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                          className="bg-background/50 border-border/50 focus:border-primary/50 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-sm font-bold text-foreground">Subject</label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Project Inquiry"
                        required
                        className="bg-background/50 border-border/50 focus:border-primary/50 transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-bold text-foreground">Message</label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us more about your project..."
                        rows={6}
                        required
                        className="resize-none bg-background/50 border-border/50 focus:border-primary/50 transition-all"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-12 text-base font-bold bg-primary text-primary-foreground hover:opacity-90 transition-all duration-300"
                    >
                      <Send className="mr-2 w-4 h-4" /> Send Message
                    </Button>
                  </form>
                </div>
              </div>
            </div>

            {/* Map & Info - Blueprint Style */}
            <div className="order-1 lg:order-2 space-y-8" id="map">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Globe className="w-6 h-6 text-primary" />
                  <h2 className="text-sm font-bold tracking-widest uppercase text-primary">Global Nodes</h2>
                </div>
                <h3 className="text-3xl font-bold mb-8 leading-tight">
                  Physical <br />
                  <span className="text-muted-foreground">Infrastructure</span>
                </h3>

                <div className="relative">
                  {/* Decorative borders */}
                  <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-primary"></div>
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-primary"></div>

                  <div className="bg-card border border-border rounded-xl overflow-hidden shadow-lg h-[300px] mb-8 relative group">
                    <iframe
                      src="https://www.google.com/maps?q=Amber+Gem+Tower+Ajman+United+Arab+Emirates&output=embed"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="grayscale hover:grayscale-0 transition-all duration-700"
                    ></iframe>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="bg-card border border-border p-6 rounded-xl hover:border-primary/50 transition-colors group">
                    <h4 className="text-lg font-bold mb-3 flex items-center text-foreground">
                      <MapPin className="w-4 h-4 mr-2 text-primary group-hover:scale-110 transition-transform" />
                      Ajman HQ
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed font-mono">
                      BC-889134, 26th Floor,<br />
                      Amber Gem Tower, Ajman
                    </p>
                  </div>
                  <div className="bg-card border border-border p-6 rounded-xl hover:border-primary/50 transition-colors group">
                    <h4 className="text-lg font-bold mb-3 flex items-center text-foreground">
                      <MapPin className="w-4 h-4 mr-2 text-primary group-hover:scale-110 transition-transform" />
                      Sharjah Node
                    </h4>
                    <p className="text-muted-foreground text-sm leading-relaxed font-mono">
                      Ahmed bin Majid Street<br />
                      Al Majaz-1, Aldeyar 303
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-secondary/20 border border-border p-8 rounded-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <Clock className="w-32 h-32" />
                </div>
                <h3 className="text-xl font-bold mb-6 flex items-center relative z-10 gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  Operation Hours
                </h3>
                <div className="space-y-4 relative z-10 font-mono text-sm">
                  <div className="flex justify-between items-center border-b border-border/50 pb-3">
                    <span className="text-muted-foreground">Mon - Fri</span>
                    <span className="font-bold text-foreground">09:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-border/50 pb-3">
                    <span className="text-muted-foreground">Saturday</span>
                    <span className="font-bold text-foreground">10:00 - 16:00</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="font-bold text-destructive">OFFLINE</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section - Documentation Style */}
      <section className="py-20 bg-background border-t border-border/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-muted-foreground mb-4">
                <Cpu size={14} />
                <span className="text-xs font-bold uppercase tracking-widest">Knowledge Base</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Documentation / FAQ</h2>
              <p className="text-muted-foreground">Common queries and troubleshooting</p>
            </div>

            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-card border border-border rounded-lg px-6 shadow-sm hover:border-primary/30 transition-colors">
                  <AccordionTrigger className="text-lg font-semibold hover:text-primary transition-colors py-6 text-left">
                    <span className="flex items-center gap-3">
                      <span className="text-primary font-mono text-sm opacity-50">0{index + 1}.</span>
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6 leading-relaxed pl-8 border-l-2 border-border ml-2">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
