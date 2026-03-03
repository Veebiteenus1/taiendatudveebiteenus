import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import {
  CheckCircle2,
  Menu,
  X,
  ArrowRight,
  Lock,
  ExternalLink,
  Plus,
  Trash2,
  Edit2,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Link as LinkIcon,
  Save,
  LogOut,
  Upload,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import cafeImg from "@/assets/images/cafe.jpg";
import portfolio1 from "@/assets/images/portfolio_1.jpg";
import logoImg from "@assets/veebisupport-removebg-preview_1772465988495.png";

interface PortfolioItem {
  id: number;
  name: string;
  description: string;
  link: string;
  image: string;
}

interface HelpItem {
  id: number;
  question: string;
  answerLink?: string;
  steps: { title: string; desc: string; image?: string }[];
}

export default function Home() {
  const { toast } = useToast();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminDialogOpen, setAdminDialogOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [openHelpId, setOpenHelpId] = useState<number | null>(null);

  // Editable Page Content
  const [content, setContent] = useState({
    heroTitle: "Loome koos veebilehe, mis päriselt töötab",
    heroDesc:
      "Pakun kaasaegseid ja mobiilisõbralikke lahendusi väikestele ettevõtetele üle Eesti. Professionaalne välimus ja lihtne haldus on garanteeritud.",
    featuresTitle: "Miks valida minu teenus?",
    contactEmail: "Veebisup@gmail.com",
    contactPhone: "+372 555 5555",
    contactLocation: "Tallinn, Eesti",
    contactTitle: "Võta ühendust ja räägime lähemalt",
    contactDesc:
      "Kirjuta mulle oma soovidest ja teeme koos lahenduse, mis sobib just sinu ettevõttele.",
    heroImage: cafeImg,
    heroPhoneImage: portfolio1,
    heroLaptopImage: cafeImg,
    footerText: "© 2026 Veebisupport. Kõik õigused kaitstud.",
    features: [
      {
        title: "Kaasaegne disain",
        desc: "Puhas ja esteetiline välimus, mis äratab usaldust.",
      },
      {
        title: "Mobiilisõbralik lahendus",
        desc: "Sinu leht näeb suurepärane välja igas seadmes.",
      },
      {
        title: "Paindlik koostöö",
        desc: "Võtan arvesse kõiki sinu soove ja vajadusi.",
      },
    ]
  });

  // Mock Data
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([
    {
      id: 1,
      name: "Kohvik Lumi",
      description: "Kaasaegne ja hubane veebileht kohvikule.",
      link: "https://example.com",
      image: cafeImg,
    },
    {
      id: 2,
      name: "Restoran Aed",
      description: "Elegantne menüü ja broneerimissüsteem.",
      link: "https://example.com",
      image: portfolio1,
    },
  ]);

  const [helpItems, setHelpItems] = useState<HelpItem[]>([
    {
      id: 1,
      question: "Kuidas muuta pilti?",
      answerLink: "https://docs.example.com",
      steps: [
        {
          title: "Logi sisse",
          desc: "Vajuta all nurgas peidetud alale ja sisesta parool.",
        },
        { title: "Vali pilt", desc: "Vajuta muutmise ikoonile pildi juures." },
        { title: "Salvesta", desc: "Uus pilt ilmub koheselt lehele." },
      ],
    },
  ]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === "veebisupport26") {
      setIsAdmin(true);
      toast({
        title: "Sisselogitud",
        description: "Saad nüüd kogu sisu muuta ja pilte drag-dropida.",
      });
      setAdminDialogOpen(false);
    } else {
      toast({
        title: "Viga",
        description: "Vale parool.",
        variant: "destructive",
      });
    }
    setAdminPassword("");
  };

  const handleLogout = () => {
    setIsAdmin(false);
    toast({ title: "Välja logitud", description: "Muudatused on lukustatud." });
  };

  const handleSave = () => {
    toast({
      title: "Salvestatud!",
      description: "Kõik muudatused on edukalt salvestatud.",
    });
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast({
        title: "Kopeeritud!",
        description: `${type} on kopeeritud lõikelauale.`,
      });
    });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Height of the slim navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const updateContent = (key: keyof typeof content, value: string) => {
    setContent((prev) => ({ ...prev, [key]: value }));
  };

  const updatePortfolio = (
    id: number,
    field: keyof PortfolioItem,
    value: string,
  ) => {
    setPortfolio((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  const updateHelp = (id: number, field: keyof HelpItem, value: any) => {
    setHelpItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  const updateFeature = (index: number, field: "title" | "desc", value: string) => {
    setContent((prev) => {
      const newFeatures = [...prev.features];
      newFeatures[index] = { ...newFeatures[index], [field]: value };
      return { ...prev, features: newFeatures };
    });
  };

  // Image Upload Logic (Mock)
  const handleImageDrop = (
    e: React.DragEvent,
    callback: (url: string) => void,
  ) => {
    e.preventDefault();
    if (!isAdmin) return;

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          callback(event.target.result as string);
          toast({
            title: "Pilt üles laaditud",
            description: "Pilt on edukalt asendatud.",
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Admin Floating Controls */}
      {isAdmin && (
        <div className="fixed bottom-8 left-8 z-[100] flex gap-3 animate-in fade-in slide-in-from-left-4">
          <Button
            onClick={handleSave}
            className="bg-green-600 hover:bg-green-700 text-white shadow-xl rounded-full h-12 px-6"
          >
            <Save className="mr-2 h-5 w-5" /> Salvesta
          </Button>
          <Button
            onClick={handleLogout}
            variant="destructive"
            className="shadow-xl rounded-full h-12 px-6"
          >
            <LogOut className="mr-2 h-5 w-5" /> Lukusta
          </Button>
        </div>
      )}
      {/* Navigation */}
      <nav
        className="fixed w-full z-50 transition-all duration-300 bg-white/95 backdrop-blur-md shadow-sm"
      >
        <div className="container mx-auto px-4 md:px-6 lg:px-12 flex justify-between items-center h-16 md:h-20">
          <div
            className="flex items-center cursor-pointer h-full py-1 md:py-2"
            onClick={() => scrollToSection("hero")}
          >
            <img
              src={logoImg}
              alt="Veebisupport Logo"
              className="h-full w-auto object-contain transition-all scale-125 md:scale-150 origin-left"
            />
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("portfolio")}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Portfoolio
            </button>
            <button
              onClick={() => scrollToSection("features")}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Eelised
            </button>
            <button
              onClick={() => scrollToSection("help")}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Abi
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              Kontakt
            </button>
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-6"
            >
              Võta ühendust
            </Button>
          </div>

          <button
            className="md:hidden text-foreground p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t shadow-xl animate-in slide-in-from-top-5 duration-300">
            <div className="flex flex-col p-6 gap-4">
              <button
                onClick={() => scrollToSection("portfolio")}
                className="text-left py-3 px-4 text-lg font-medium hover:bg-muted rounded-xl"
              >
                Portfoolio
              </button>
              <button
                onClick={() => scrollToSection("features")}
                className="text-left py-3 px-4 text-lg font-medium hover:bg-muted rounded-xl"
              >
                Eelised
              </button>
              <button
                onClick={() => scrollToSection("help")}
                className="text-left py-3 px-4 text-lg font-medium hover:bg-muted rounded-xl"
              >
                Abi
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-left py-3 px-4 text-lg font-medium hover:bg-muted rounded-xl"
              >
                Kontakt
              </button>
              <Button
                onClick={() => scrollToSection("contact")}
                className="w-full bg-primary text-white h-14 rounded-xl text-lg mt-2"
              >
                Võta ühendust
              </Button>
            </div>
          </div>
        )}
      </nav>
      {/* Hero */}
      <section
        id="hero"
        className="pt-32 pb-20 md:pt-48 md:pb-40 px-6 lg:px-12 relative overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center text-left">
            <div className="space-y-8">
              {isAdmin ? (
                <textarea
                  className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1] bg-white/50 p-2 rounded-lg border-2 border-dashed border-primary/20 w-full focus:ring-0 resize-none"
                  value={content.heroTitle}
                  onChange={(e) => updateContent("heroTitle", e.target.value)}
                />
              ) : (
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
                  {content.heroTitle}
                </h1>
              )}

              {isAdmin ? (
                <textarea
                  className="text-lg md:text-xl text-foreground/70 bg-white/50 p-2 rounded-lg border-2 border-dashed border-primary/20 w-full focus:ring-0 resize-none"
                  value={content.heroDesc}
                  onChange={(e) => updateContent("heroDesc", e.target.value)}
                />
              ) : (
                <p className="text-lg md:text-xl text-foreground/70">
                  {content.heroDesc}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  onClick={() => scrollToSection("contact")}
                  size="lg"
                  className="rounded-full px-10 bg-primary h-14 text-lg"
                >
                  Alusta siit
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  onClick={() => scrollToSection("portfolio")}
                  variant="outline"
                  size="lg"
                  className="rounded-full px-10 border-primary text-primary hover:bg-primary/5 h-14 text-lg"
                >
                  Vaata töid
                </Button>
              </div>
            </div>

            <div className="relative h-[400px] md:h-[500px] flex items-center justify-center">
              {/* Laptop Mockup */}
              <div
                className={`absolute top-0 right-0 w-[85%] aspect-video bg-slate-900 rounded-xl border-4 border-slate-800 shadow-2xl overflow-hidden transition-all ${isAdmin ? "cursor-copy border-primary/40" : ""}`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) =>
                  handleImageDrop(e, (url) => updateContent("heroLaptopImage", url))
                }
              >
                <img
                  src={content.heroLaptopImage}
                  alt="Laptop Screen"
                  className="w-full h-full object-cover"
                />
                {isAdmin && (
                  <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white opacity-0 hover:opacity-100 transition-opacity">
                    <Upload size={32} />
                    <p className="text-xs font-bold mt-2">Laptop pilt</p>
                  </div>
                )}
              </div>

              {/* Phone Mockup */}
              <div
                className={`absolute bottom-0 left-0 w-[30%] aspect-[9/19] bg-slate-900 rounded-[2.5rem] border-8 border-slate-800 shadow-2xl overflow-hidden z-10 transition-all ${isAdmin ? "cursor-copy border-primary/40" : ""}`}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) =>
                  handleImageDrop(e, (url) => updateContent("heroPhoneImage", url))
                }
              >
                <img
                  src={content.heroPhoneImage}
                  alt="Phone Screen"
                  className="w-full h-full object-cover"
                />
                {isAdmin && (
                  <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white opacity-0 hover:opacity-100 transition-opacity">
                    <Upload size={24} />
                    <p className="text-[10px] font-bold mt-1">Telefon</p>
                  </div>
                )}
                {/* Phone Notch/Speaker */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-6 bg-slate-800 rounded-b-xl z-20" />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 px-6 lg:px-12 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="flex justify-between items-end mb-16">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Tehtud tööd
              </h2>
              <p className="text-foreground/60 max-w-md">
                Valik hiljuti valminud projekte ja lahendusi.
              </p>
            </div>
            {isAdmin && (
              <Button
                onClick={() =>
                  setPortfolio([
                    ...portfolio,
                    {
                      id: Date.now(),
                      name: "Uus projekt",
                      description: "Kirjeldus",
                      link: "#",
                      image: cafeImg,
                    },
                  ])
                }
                className="bg-green-600 hover:bg-green-700 text-white rounded-full"
              >
                <Plus className="mr-2 h-4 w-4" /> Lisa projekt
              </Button>
            )}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolio.map((item) => (
              <Card
                key={item.id}
                className="group overflow-hidden border-none shadow-xl shadow-black/[0.04] bg-muted/30"
              >
                <div
                  className={`aspect-video relative overflow-hidden ${isAdmin ? "cursor-copy" : ""}`}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) =>
                    handleImageDrop(e, (url) =>
                      updatePortfolio(item.id, "image", url),
                    )
                  }
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  />
                  {isAdmin && (
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
                      <Upload size={24} />
                    </div>
                  )}
                  {isAdmin && (
                    <div className="absolute top-2 right-2 flex gap-2">
                      <Button
                        size="icon"
                        variant="destructive"
                        className="h-8 w-8"
                        onClick={() =>
                          setPortfolio(
                            portfolio.filter((p) => p.id !== item.id),
                          )
                        }
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  )}
                </div>
                <CardContent className="p-6 space-y-4">
                  {isAdmin ? (
                    <div className="space-y-3">
                      <Input
                        value={item.name}
                        onChange={(e) =>
                          updatePortfolio(item.id, "name", e.target.value)
                        }
                        className="font-bold border-primary/20"
                      />
                      <textarea
                        className="w-full text-sm p-2 rounded-md border border-primary/20 bg-transparent"
                        value={item.description}
                        onChange={(e) =>
                          updatePortfolio(
                            item.id,
                            "description",
                            e.target.value,
                          )
                        }
                      />
                      <Input
                        value={item.link}
                        onChange={(e) =>
                          updatePortfolio(item.id, "link", e.target.value)
                        }
                        className="text-xs text-primary"
                      />
                    </div>
                  ) : (
                    <>
                      <h3 className="text-xl font-bold">{item.name}</h3>
                      <p className="text-foreground/70 text-sm leading-relaxed">
                        {item.description}
                      </p>
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-primary font-semibold text-sm hover:underline"
                      >
                        Külasta veebilehte{" "}
                        <ExternalLink size={14} className="ml-1" />
                      </a>
                    </>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* Features */}
      <section id="features" className="py-24 px-6 lg:px-12 bg-primary/5">
        <div className="container mx-auto max-w-6xl text-center">
          {isAdmin ? (
            <Input
              value={content.featuresTitle}
              onChange={(e) => updateContent("featuresTitle", e.target.value)}
              className="text-3xl md:text-5xl font-bold tracking-tight bg-transparent border-none text-center mb-16 focus:ring-0"
            />
          ) : (
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-16">
              {content.featuresTitle}
            </h2>
          )}
          <div className="grid lg:grid-cols-3 gap-8">
            {content.features.map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-5 p-8 rounded-3xl bg-white shadow-sm border border-primary/5"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                  <CheckCircle2 size={32} />
                </div>
                <div className="w-full">
                  {isAdmin ? (
                    <div className="space-y-2">
                      <Input
                        value={item.title}
                        onChange={(e) => updateFeature(i, "title", e.target.value)}
                        className="text-xl font-bold text-center border-primary/10"
                      />
                      <textarea
                        value={item.desc}
                        onChange={(e) => updateFeature(i, "desc", e.target.value)}
                        className="w-full text-foreground/60 text-center text-sm p-2 rounded-md border border-primary/10 bg-transparent resize-none"
                        rows={3}
                      />
                    </div>
                  ) : (
                    <>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-foreground/60 leading-relaxed">
                        {item.desc}
                      </p>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Help / FAQ Section */}
      <section id="help" className="py-24 px-6 lg:px-12 bg-white">
        <div className="container mx-auto max-w-4xl">
          <div className="flex justify-between items-end mb-16">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">Abi ja Õpetused</h2>
              <p className="text-foreground/60">
                Vastused korduma kippuvatele küsimustele ja juhised.
              </p>
            </div>
            {isAdmin && (
              <Button
                onClick={() =>
                  setHelpItems([
                    ...helpItems,
                    { id: Date.now(), question: "Uus küsimus", steps: [] },
                  ])
                }
                className="bg-primary text-white rounded-full"
              >
                <Plus className="mr-2 h-4 w-4" /> Lisa õpetus
              </Button>
            )}
          </div>

          <div className="space-y-4">
            {helpItems.map((item) => (
              <div
                key={item.id}
                className="border rounded-2xl overflow-hidden relative"
              >
                {isAdmin && (
                  <div className="absolute top-4 right-12 flex gap-2 z-10">
                    <Button
                      size="icon"
                      variant="destructive"
                      className="h-8 w-8"
                      onClick={() =>
                        setHelpItems(helpItems.filter((h) => h.id !== item.id))
                      }
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                )}
                <button
                  onClick={() =>
                    setOpenHelpId(openHelpId === item.id ? null : item.id)
                  }
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-center gap-3 font-bold text-lg w-full pr-8">
                    <HelpCircle className="text-primary" />
                    {isAdmin ? (
                      <Input
                        value={item.question}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) =>
                          updateHelp(item.id, "question", e.target.value)
                        }
                        className="bg-transparent border-primary/20"
                      />
                    ) : (
                      item.question
                    )}
                  </div>
                  {openHelpId === item.id ? <ChevronUp /> : <ChevronDown />}
                </button>
                {openHelpId === item.id && (
                  <div className="p-8 bg-muted/10 border-t space-y-8 animate-in slide-in-from-top-2">
                    <div className="grid md:grid-cols-3 gap-6">
                      {item.steps.map((step, idx) => (
                        <div key={idx} className="space-y-3 relative group">
                          {isAdmin && (
                            <Button
                              size="icon"
                              variant="destructive"
                              className="absolute -top-2 -right-2 h-6 w-6 opacity-0 group-hover:opacity-100"
                              onClick={() => {
                                const newSteps = [...item.steps];
                                newSteps.splice(idx, 1);
                                updateHelp(item.id, "steps", newSteps);
                              }}
                            >
                              <Trash2 size={10} />
                            </Button>
                          )}
                          <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                            {idx + 1}
                          </div>
                          {isAdmin ? (
                            <>
                              <Input
                                value={step.title}
                                onChange={(e) => {
                                  const newSteps = [...item.steps];
                                  newSteps[idx].title = e.target.value;
                                  updateHelp(item.id, "steps", newSteps);
                                }}
                                className="font-bold text-sm"
                              />
                              <textarea
                                className="w-full text-xs p-2 rounded-md border border-primary/20"
                                value={step.desc}
                                onChange={(e) => {
                                  const newSteps = [...item.steps];
                                  newSteps[idx].desc = e.target.value;
                                  updateHelp(item.id, "steps", newSteps);
                                }}
                              />
                            </>
                          ) : (
                            <>
                              <h4 className="font-bold">{step.title}</h4>
                              <p className="text-sm text-foreground/60">
                                {step.desc}
                              </p>
                            </>
                          )}
                        </div>
                      ))}
                      {isAdmin && (
                        <Button
                          variant="outline"
                          className="border-dashed border-2 h-full min-h-[100px]"
                          onClick={() =>
                            updateHelp(item.id, "steps", [
                              ...item.steps,
                              { title: "Uus samm", desc: "Kirjeldus" },
                            ])
                          }
                        >
                          <Plus className="mr-2 h-4 w-4" /> Lisa samm
                        </Button>
                      )}
                    </div>

                    <div className="pt-4 border-t border-primary/10">
                      {isAdmin ? (
                        <div className="flex items-center gap-3">
                          <LinkIcon size={16} className="text-primary" />
                          <Input
                            placeholder="Lisa link pikemale juhendile..."
                            value={item.answerLink || ""}
                            onChange={(e) =>
                              updateHelp(item.id, "answerLink", e.target.value)
                            }
                            className="text-sm border-primary/20"
                          />
                        </div>
                      ) : (
                        item.answerLink && (
                          <a
                            href={item.answerLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-primary font-bold text-sm hover:underline"
                          >
                            Loe põhjalikku juhendit{" "}
                            <ExternalLink size={14} className="ml-1" />
                          </a>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Contact */}
      <section
        id="contact"
        className="py-24 px-6 lg:px-12 bg-primary text-primary-foreground relative"
      >
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6 md:space-y-8">
              {isAdmin ? (
                <textarea
                  className="text-4xl md:text-5xl font-bold leading-tight bg-white/10 p-2 rounded-lg border-2 border-dashed border-white/20 w-full focus:ring-0 resize-none text-white"
                  value={content.contactTitle}
                  onChange={(e) =>
                    updateContent("contactTitle", e.target.value)
                  }
                />
              ) : (
                <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                  {content.contactTitle}
                </h2>
              )}

              {isAdmin ? (
                <textarea
                  className="text-lg text-primary-foreground/80 bg-white/10 p-2 rounded-lg border-2 border-dashed border-white/20 w-full focus:ring-0 resize-none text-white"
                  value={content.contactDesc}
                  onChange={(e) => updateContent("contactDesc", e.target.value)}
                />
              ) : (
                <p className="text-lg text-primary-foreground/80">
                  {content.contactDesc}
                </p>
              )}
            </div>

            <Card className="bg-white/10 backdrop-blur-lg border-white/20 p-8 rounded-[2rem] shadow-2xl text-white">
              <div className="space-y-8 h-full flex flex-col justify-center py-4">
                <h3 className="text-2xl font-bold mb-4 text-center">Võta ühendust</h3>
                
                <button 
                  onClick={() => copyToClipboard(content.contactPhone, "Telefoninumber")}
                  className="group flex flex-col items-center text-center gap-6 p-8 rounded-3xl bg-white/5 hover:bg-white/10 transition-all border border-white/10 hover:border-white/30 w-full"
                >
                  <div className="w-20 h-20 rounded-2xl bg-primary-foreground text-primary flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <Phone size={40} />
                  </div>
                  <div>
                    <p className="text-sm opacity-60 uppercase tracking-widest font-bold mb-2">Helista meile</p>
                    {isAdmin ? (
                      <Input
                        value={content.contactPhone}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => updateContent("contactPhone", e.target.value)}
                        className="bg-transparent border-none p-0 h-auto text-2xl md:text-4xl font-bold text-white text-center focus-visible:ring-0"
                      />
                    ) : (
                      <p className="text-2xl md:text-4xl font-bold">{content.contactPhone}</p>
                    )}
                    <p className="text-xs opacity-40 mt-2 font-medium">Vajuta kopeerimiseks</p>
                  </div>
                </button>

                <button 
                  onClick={() => copyToClipboard(content.contactEmail, "E-post")}
                  className="group flex flex-col items-center text-center gap-6 p-8 rounded-3xl bg-white/5 hover:bg-white/10 transition-all border border-white/10 hover:border-white/30 w-full"
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary-foreground text-primary flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <Mail size={32} />
                  </div>
                  <div>
                    <p className="text-sm opacity-60 uppercase tracking-widest font-bold mb-2">Kirjuta meile</p>
                    {isAdmin ? (
                      <Input
                        value={content.contactEmail}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => updateContent("contactEmail", e.target.value)}
                        className="bg-transparent border-none p-0 h-auto text-xl md:text-2xl font-bold text-white text-center focus-visible:ring-0"
                      />
                    ) : (
                      <p className="text-xl md:text-2xl font-bold break-all">{content.contactEmail}</p>
                    )}
                    <p className="text-xs opacity-40 mt-2 font-medium">Vajuta kopeerimiseks</p>
                  </div>
                </button>
              </div>
            </Card>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-foreground text-background py-20 px-6 lg:px-12 relative border-t border-white/5">
        <div className="container mx-auto flex flex-col items-center gap-12">
          <div className="flex flex-col items-center gap-6">
            <img
              src={logoImg}
              alt="Veebisupport Logo"
              className="h-24 md:h-32 grayscale brightness-200 transition-all"
            />
            <p className="text-lg font-medium opacity-60">Sinu partner veebimaailmas</p>
          </div>
          
          <div className="flex gap-12 text-base font-bold">
            <button onClick={() => scrollToSection("portfolio")} className="hover:text-primary transition-colors">
              Portfoolio
            </button>
            <button onClick={() => scrollToSection("help")} className="hover:text-primary transition-colors">
              Abi
            </button>
            <button onClick={() => scrollToSection("contact")} className="hover:text-primary transition-colors">
              Kontakt
            </button>
          </div>
          
          <div className="w-full max-w-4xl h-px bg-white/10" />
          
          <div className="flex flex-col md:flex-row justify-between w-full max-w-4xl text-sm opacity-40 gap-4 text-center md:text-left">
            {isAdmin ? (
              <Input
                value={content.footerText}
                onChange={(e) => updateContent("footerText", e.target.value)}
                className="bg-transparent border-dashed border-white/20 text-white w-full max-w-xs"
              />
            ) : (
              <p>{content.footerText}</p>
            )}
            <p>Tallinn, Eesti</p>
          </div>
        </div>

        <div
          className="absolute bottom-0 right-0 w-12 h-12 cursor-default z-50 group"
          onClick={() => setAdminDialogOpen(true)}
        >
          <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-20 transition-opacity">
            <Lock size={12} />
          </div>
        </div>
      </footer>
      <Dialog open={adminDialogOpen} onOpenChange={setAdminDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Haldus</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <Input
              type="password"
              placeholder="Parool"
              value={adminPassword}
              onChange={(e) => setAdminPassword(e.target.value)}
              autoFocus
            />
            <Button type="submit" className="w-full">
              Logi sisse
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
