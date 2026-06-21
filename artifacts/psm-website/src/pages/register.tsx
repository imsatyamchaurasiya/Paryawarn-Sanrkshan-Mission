import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CheckCircle2, UserPlus } from "lucide-react";
import { useCreateRegistration } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  level: z.enum(["national", "state", "district", "block"]),
  name: z.string().min(2, "नाम आवश्यक है"),
  fatherOrHusbandName: z.string().min(2, "पिता/पति का नाम आवश्यक है"),
  address: z.string().min(5, "पूरा पता आवश्यक है"),
  mobile1: z.string().min(10, "वैध मोबाइल नंबर आवश्यक है"),
  mobile2: z.string().optional(),
  whatsapp: z.string().optional(),
  education: z.string().min(1, "शैक्षिक योग्यता आवश्यक है"),
  experience: z.string().optional(),
  aadhaar: z.string().optional(),
  pan: z.string().optional(),
  bankName: z.string().optional(),
  accountNumber: z.string().optional(),
  ifscCode: z.string().optional(),
  consent1: z.boolean().refine(val => val === true, "सहमति आवश्यक है"),
  consent2: z.boolean().refine(val => val === true, "सहमति आवश्यक है"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Register() {
  const { toast } = useToast();
  const [successId, setSuccessId] = useState<string | null>(null);
  const createRegistration = useCreateRegistration();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      level: "block",
      name: "",
      fatherOrHusbandName: "",
      address: "",
      mobile1: "",
      mobile2: "",
      whatsapp: "",
      education: "",
      experience: "",
      aadhaar: "",
      pan: "",
      bankName: "",
      accountNumber: "",
      ifscCode: "",
      consent1: false,
      consent2: false,
    },
  });

  const onSubmit = (data: FormValues) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { consent1, consent2, ...apiData } = data;
    createRegistration.mutate(
      { data: apiData },
      {
        onSuccess: (res) => {
          setSuccessId(res.registrationId);
          window.scrollTo(0, 0);
        },
        onError: () => {
          toast({
            title: "त्रुटि",
            description: "पंजीकरण विफल रहा। कृपया पुनः प्रयास करें।",
            variant: "destructive",
          });
        }
      }
    );
  };

  if (successId) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 p-4">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl text-center max-w-lg w-full border border-border">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-4">पंजीकरण सफल!</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            पर्यावरण संरक्षण मिशन में आपका स्वागत है। आपका पंजीकरण सफलतापूर्वक सबमिट कर दिया गया है।
          </p>
          <div className="bg-gray-50 p-6 rounded-xl border border-dashed border-border mb-8">
            <p className="text-sm text-muted-foreground mb-2">आपका पंजीकरण नंबर:</p>
            <p className="text-2xl font-mono font-bold text-primary tracking-wider">{successId}</p>
          </div>
          <Button onClick={() => setSuccessId(null)} className="w-full bg-secondary hover:bg-secondary/90">
            नया पंजीकरण करें
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
            <UserPlus className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">ऑनलाइन पंजीकरण</h1>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-muted-foreground">
            राष्ट्र निर्माण के इस महायज्ञ में अपना योगदान दें
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-border p-6 md:p-10">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              <FormField
                control={form.control}
                name="level"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-bold text-foreground">पंजीकरण का स्तर चुनें</FormLabel>
                    <Tabs value={field.value} onValueChange={field.onChange} className="w-full mt-2">
                      <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
                        <TabsTrigger value="national" className="py-3 text-sm">राष्ट्रीय स्तर</TabsTrigger>
                        <TabsTrigger value="state" className="py-3 text-sm">प्रदेश स्तर</TabsTrigger>
                        <TabsTrigger value="district" className="py-3 text-sm">जिला स्तर</TabsTrigger>
                        <TabsTrigger value="block" className="py-3 text-sm">ब्लॉक स्तर</TabsTrigger>
                      </TabsList>
                    </Tabs>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>पूरा नाम <span className="text-red-500">*</span></FormLabel>
                    <FormControl><Input placeholder="अपना नाम दर्ज करें" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="fatherOrHusbandName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>पिता/पति का नाम <span className="text-red-500">*</span></FormLabel>
                    <FormControl><Input placeholder="पिता या पति का नाम" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="mobile1" render={({ field }) => (
                  <FormItem>
                    <FormLabel>मोबाइल नंबर 1 <span className="text-red-500">*</span></FormLabel>
                    <FormControl><Input type="tel" placeholder="10 अंकों का नंबर" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="whatsapp" render={({ field }) => (
                  <FormItem>
                    <FormLabel>व्हाट्सएप नंबर</FormLabel>
                    <FormControl><Input type="tel" placeholder="व्हाट्सएप नंबर" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                
                <div className="md:col-span-2">
                  <FormField control={form.control} name="address" render={({ field }) => (
                    <FormItem>
                      <FormLabel>पूरा पता <span className="text-red-500">*</span></FormLabel>
                      <FormControl><Input placeholder="ग्राम/मोहल्ला, पोस्ट, थाना, जिला, पिन कोड" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>

                <FormField control={form.control} name="education" render={({ field }) => (
                  <FormItem>
                    <FormLabel>शैक्षिक योग्यता <span className="text-red-500">*</span></FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="योग्यता चुनें" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="हाईस्कूल">हाईस्कूल</SelectItem>
                        <SelectItem value="इंटरमीडिएट">इंटरमीडिएट</SelectItem>
                        <SelectItem value="बी.ए.">बी.ए.</SelectItem>
                        <SelectItem value="बी.एस.सी.">बी.एस.सी.</SelectItem>
                        <SelectItem value="अन्य">अन्य</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="experience" render={({ field }) => (
                  <FormItem>
                    <FormLabel>कार्य का अनुभव</FormLabel>
                    <FormControl><Input placeholder="अनुभव का विवरण (यदि हो)" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <div className="md:col-span-2 py-4">
                  <div className="h-px bg-border w-full"></div>
                </div>

                <FormField control={form.control} name="aadhaar" render={({ field }) => (
                  <FormItem>
                    <FormLabel>आधार नंबर</FormLabel>
                    <FormControl><Input placeholder="12 अंकों का आधार नंबर" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="pan" render={({ field }) => (
                  <FormItem>
                    <FormLabel>पैन नंबर</FormLabel>
                    <FormControl><Input placeholder="PAN नंबर" className="uppercase" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="bankName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>बैंक का नाम</FormLabel>
                    <FormControl><Input placeholder="बैंक का नाम" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="accountNumber" render={({ field }) => (
                  <FormItem>
                    <FormLabel>खाता संख्या</FormLabel>
                    <FormControl><Input placeholder="बैंक खाता संख्या" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="ifscCode" render={({ field }) => (
                  <FormItem>
                    <FormLabel>IFSC Code</FormLabel>
                    <FormControl><Input placeholder="IFSC कोड" className="uppercase" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>

              <div className="space-y-4 bg-muted/50 p-6 rounded-xl border border-border">
                <FormField control={form.control} name="consent1" render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="text-sm font-normal text-muted-foreground cursor-pointer">
                        मैं प्रमाणित करता/करती हूँ कि मेरे द्वारा दी गई सभी जानकारी सत्य एवं सही है।
                      </FormLabel>
                    </div>
                  </FormItem>
                )} />
                <FormField control={form.control} name="consent2" render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="text-sm font-normal text-muted-foreground cursor-pointer">
                        मैं पर्यावरण संरक्षण मिशन के नियमों और शर्तों का पालन करने के लिए सहमत हूँ।
                      </FormLabel>
                    </div>
                  </FormItem>
                )} />
              </div>

              <Button 
                type="submit" 
                className="w-full md:w-auto md:px-12 h-14 text-lg bg-primary hover:bg-primary/90"
                disabled={createRegistration.isPending}
              >
                {createRegistration.isPending ? "कृपया प्रतीक्षा करें..." : "पंजीकरण सबमिट करें"}
              </Button>

            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
