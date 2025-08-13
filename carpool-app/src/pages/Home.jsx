import Header from "@/components/Header";
import { useState, useEffect } from "react";
import { MapPin, Navigation, Calendar, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import seu from "@/assets/seu.jpg";

const Home = () => {
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [pickupSuggestions, setPickupSuggestions] = useState([]);
  const [dropoffSuggestions, setDropoffSuggestions] = useState([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const fetchSuggestions = async (query) => {
    const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=6&countrycodes=us&q=${encodeURIComponent(
      query
    )}`;

    const res = await fetch(url, { headers: {"Accept-Language": "en" } });
    if (!res.ok) return [];
    const data = await res.json();
    console.log(data);
    return data.map((d) => (
      {id: d.place_id,
        label: d.display_name,
        lat: parseFloat(d.lat),
        lon: parseFloat(d.lon)
      }
    ));
  };

  useEffect(() => {
    if (pickup.trim().length < 3) {
      setPickupSuggestions([]);
      return;
    }
    const t = setTimeout( async () => {
      const items = await fetchSuggestions(pickup);
      setPickupSuggestions(items || []);
    }, 100);

    return () => clearTimeout(t);
  }, [pickup]);

  useEffect(() => {
    if (dropoff.trim().length < 3) {
      setDropoffSuggestions([]);
      return;
    }
    const t = setTimeout( async () => {
      const items = await fetchSuggestions(dropoff);
      setDropoffSuggestions(items || []);
    }, 100);

    return () => clearTimeout(t);
  }, [dropoff]);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="relative min-h-screen bg-background pt-16 overflow-hidden">
          <div className="container mx-auto px-4 py-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
              <div className="space-y-8">
                <div className="space-y-6">
                  <h1 className="text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                    Reach St. Edward's more conveniently with{" "}
                    <span className="text-primary">RideSEU</span>
                  </h1>
                  <p className="text-s text-muted-foreground max-w-md">
                    Request a ride, hop in, and go. Choose from multiple ride
                    types and connect with St. Edward's University community.
                  </p>
                </div>

                {/* Uber style booking */}
                <div className="bg-card rounded-lg border border-border p-6 space-y-4 max-w-md">
                  <div className="space-y-3">
                    <div className="relative">
                      <MapPin
                        className="absolute left-3 top-3 text-primary"
                        size={20}
                      />
                      <Input
                        value={pickup}
                        list="pickup-suggestions"
                        placeholder="Pickup location"
                        className="pl-10 h-12 text-base"
                        onChange={(e) => setPickup(e.target.value)}
                      />
                      <datalist id="pickup-suggestions">
                        {pickupSuggestions.map((d) => (
                          <option key={d.id} value={d.label} />
                        ))}
                      </datalist>   
                    </div>
                    <div className="relative">
                      <Navigation
                        className="absolute left-3 top-3 text-primary"
                        size={20}
                      />
                      <Input
                        value={dropoff}
                        list="dropoff-suggestions"
                        placeholder="Where to?"
                        className="pl-10 h-12 text-base"
                        onChange={(e) => setDropoff(e.target.value)}
                      />
                      <datalist id="dropoff-suggestions">
                        {dropoffSuggestions.map((d) => (
                          <option key={d.id} value={d.label} />
                        ))}
                      </datalist>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="relative">
                        <Calendar
                          className="absolute left-3 top-3 text-primary"
                          size={20}
                        />
                        <Input
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className={`pl-10 h-12 text-base ${
                            date ? "text-base" : "text-muted-foreground"}
                          }`}
                        />
                      </div>
                      <div className="relative">
                        <Clock
                          className="absolute left-3 top-3 text-primary"
                          size={20}
                        />
                        <Input
                          type="time"
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          placeholder="Time"
                          className={`pl-10 h-12 text-base ${
                            time? "text-base" : "text-muted-foreground"}
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                  <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium">
                    Request Now
                  </Button>
                </div>
              </div>
              <div className="relative hidden lg:block h-full">
                <img
                  src={seu}
                  alt="seu-img"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
