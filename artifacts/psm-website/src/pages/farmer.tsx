import { useState } from "react";
import { Calculator, Sprout, TrendingUp, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const trees = [
  { id: "sandalwood", name: "चंदन", cost: 50000, years: "15 वर्ष", income: "1 करोड़+", multiplier: 10000000 },
  { id: "teak", name: "सागौन", cost: 20000, years: "10-12 वर्ष", income: "20 लाख", multiplier: 2000000 },
  { id: "mahogany", name: "महोगनी", cost: 15000, years: "8-10 वर्ष", income: "15 लाख", multiplier: 1500000 },
  { id: "bamboo", name: "बांस", cost: 5000, years: "3-5 वर्ष", income: "3 लाख", multiplier: 300000 },
  { id: "arjun", name: "अर्जुन", cost: 8000, years: "5-7 वर्ष", income: "5 लाख", multiplier: 500000 },
  { id: "mango", name: "आम", cost: 10000, years: "4-5 वर्ष", income: "8 लाख", multiplier: 800000 },
  { id: "amla", name: "आंवला", cost: 6000, years: "3-4 वर्ष", income: "4 लाख", multiplier: 400000 },
];

export default function Farmer() {
  const [selectedTree, setSelectedTree] = useState(trees[0].id);
  const [acres, setAcres] = useState("1");
  const [result, setResult] = useState<{cost: number, income: number, years: string} | null>(null);

  const calculateIncome = () => {
    const tree = trees.find(t => t.id === selectedTree);
    const acreNum = parseFloat(acres) || 0;
    if (tree && acreNum > 0) {
      setResult({
        cost: tree.cost * acreNum,
        income: tree.multiplier * acreNum,
        years: tree.years
      });
    }
  };

  const formatCurrency = (num: number) => {
    if (num >= 10000000) return `₹${(num / 10000000).toFixed(1)} करोड़`;
    if (num >= 100000) return `₹${(num / 100000).toFixed(1)} लाख`;
    return `₹${num.toLocaleString('en-IN')}`;
  };

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">किसान समृद्धि कार्यक्रम</h1>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            व्यावसायिक वृक्षारोपण के माध्यम से किसानों की आय बढ़ाने की पहल
          </p>
        </div>

        {/* Tree Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20">
          {trees.map((tree) => (
            <div key={tree.id} className="bg-white rounded-xl p-6 shadow-sm border border-border hover:shadow-md hover:border-primary/40 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-primary">
                  <Sprout className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{tree.name}</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">प्रति एकड़ लागत:</span>
                  <span className="font-semibold">₹{tree.cost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">परिपक्वता समय:</span>
                  <span className="font-semibold">{tree.years}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border mt-2">
                  <span className="text-primary font-medium">अनुमानित आय:</span>
                  <span className="font-bold text-secondary">₹{tree.income}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Calculator */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-border max-w-4xl mx-auto mb-20">
          <div className="flex items-center gap-4 mb-8 justify-center">
            <Calculator className="w-8 h-8 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold">आय कैलकुलेटर</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">वृक्ष का प्रकार चुनें</label>
                <Select value={selectedTree} onValueChange={setSelectedTree}>
                  <SelectTrigger className="w-full h-12 text-base">
                    <SelectValue placeholder="वृक्ष चुनें" />
                  </SelectTrigger>
                  <SelectContent>
                    {trees.map(t => (
                      <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">भूमि का क्षेत्रफल (एकड़ में)</label>
                <Input 
                  type="number" 
                  min="0.1" 
                  step="0.1"
                  value={acres}
                  onChange={(e) => setAcres(e.target.value)}
                  className="h-12 text-base"
                />
              </div>

              <Button onClick={calculateIncome} className="w-full h-12 text-base bg-primary hover:bg-primary/90">
                आय की गणना करें
              </Button>
            </div>

            {/* Results */}
            <div className="bg-gray-50 rounded-2xl p-6 border border-border flex flex-col justify-center">
              {result ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded-full text-blue-600 shadow-sm">
                      <IndianRupee className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">अनुमानित लागत</p>
                      <p className="text-2xl font-bold text-foreground">₹{result.cost.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded-full text-orange-500 shadow-sm">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">अपेक्षित आय ({result.years} बाद)</p>
                      <p className="text-3xl font-extrabold text-secondary">{formatCurrency(result.income)}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center text-muted-foreground">
                  <Calculator className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p>क्षेत्रफल दर्ज करें और गणना बटन पर क्लिक करें</p>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
