import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { MapPin, Phone, Mail, MessageSquare } from "lucide-react";
import { useSubmitContact } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "नाम आवश्यक है"),
  mobile: z.string().min(10, "वैध मोबाइल नंबर आवश्यक है"),
  email: z.string().email("वैध ईमेल आवश्यक है").optional().or(z.literal("")),
  subject: z.string().optional(),
  message: z.string().min(10, "संदेश कम से कम 10 अक्षरों का होना चाहिए"),
});

export default function Contact() {
  const { toast } = useToast();
  const submitContact = useSubmitContact();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      mobile: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    submitContact.mutate(
      { data },
      {
        onSuccess: () => {
          toast({
            title: "संदेश भेजा गया",
            description: "हम जल्द ही आपसे संपर्क करेंगे।",
          });
          form.reset();
        },
        onError: () => {
          toast({
            title: "त्रुटि",
            description: "संदेश भेजने में विफल। कृपया पुनः प्रयास करें।",
            variant: "destructive",
          });
        }
      }
    );
  };

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">संपर्क करें</h1>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            मिशन से जुड़ने या किसी भी जानकारी के लिए हमसे संपर्क करें
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Contact Info */}
          <div className="md:col-span-1 space-y-8">
            <div className="bg-gray-50 p-8 rounded-2xl border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-6">संपर्क विवरण</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-full text-primary shadow-sm mt-1 shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">फोन नंबर</p>
                    <p className="text-muted-foreground mb-2">संस्थापक: रेवती रमण पाण्डेय</p>
                    <a href="tel:9451679207" className="text-xl font-bold text-primary hover:text-primary/80 transition-colors">9451679207</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-full text-green-600 shadow-sm mt-1 shrink-0">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">व्हाट्सएप</p>
                    <a 
                      href="https://wa.me/919451679207" 
                      target="_blank" 
                      rel="noreferrer"
                      className="inline-flex items-center justify-center bg-[#25D366] hover:bg-[#20b858] text-white px-6 py-2 rounded-full font-medium transition-colors"
                    >
                      मैसेज भेजें
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-full text-primary shadow-sm mt-1 shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">कार्यालय</p>
                    <p className="text-muted-foreground">पर्यावरण संरक्षण मिशन<br/>बेरोजगार कल्याण फाउंडेशन<br/>(Reg. 17/2025)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2">
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-6">हमें संदेश भेजें</h3>
              
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="name" render={({ field }) => (
                      <FormItem>
                        <FormLabel>पूरा नाम <span className="text-red-500">*</span></FormLabel>
                        <FormControl><Input placeholder="आपका नाम" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="mobile" render={({ field }) => (
                      <FormItem>
                        <FormLabel>मोबाइल नंबर <span className="text-red-500">*</span></FormLabel>
                        <FormControl><Input type="tel" placeholder="मोबाइल नंबर" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="email" render={({ field }) => (
                      <FormItem>
                        <FormLabel>ईमेल (वैकल्पिक)</FormLabel>
                        <FormControl><Input type="email" placeholder="ईमेल आईडी" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="subject" render={({ field }) => (
                      <FormItem>
                        <FormLabel>विषय</FormLabel>
                        <FormControl><Input placeholder="किस विषय में बात करनी है?" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>

                  <FormField control={form.control} name="message" render={({ field }) => (
                    <FormItem>
                      <FormLabel>संदेश <span className="text-red-500">*</span></FormLabel>
                      <FormControl>
                        <Textarea placeholder="अपना संदेश यहाँ लिखें..." className="min-h-[150px] resize-y" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <Button 
                    type="submit" 
                    className="w-full md:w-auto md:px-12 h-14 text-lg bg-primary hover:bg-primary/90"
                    disabled={submitContact.isPending}
                  >
                    {submitContact.isPending ? "भेजा जा रहा है..." : "संदेश भेजें"}
                  </Button>
                </form>
              </Form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
