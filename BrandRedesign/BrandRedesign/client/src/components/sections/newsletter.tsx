import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const scrollRef = useScrollAnimation();

  const subscriptionMutation = useMutation({
    mutationFn: async (email: string) => {
      const response = await apiRequest("POST", "/api/newsletter/subscribe", { email });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Successfully subscribed!",
        description: "Welcome to the Stellar Coffee community.",
      });
      setEmail("");
      queryClient.invalidateQueries({ queryKey: ["/api/newsletter"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Subscription failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Email required",
        description: "Please enter your email address.",
        variant: "destructive",
      });
      return;
    }
    subscriptionMutation.mutate(email);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary/20 to-secondary/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div ref={scrollRef} className="scroll-fade">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Join the <span className="gradient-text">Stellar</span> Community
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Get exclusive access to new blends, brewing tips, and special events
          </p>
          
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-4">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
              data-testid="input-newsletter-email"
            />
            <Button 
              type="submit"
              disabled={subscriptionMutation.isPending}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-newsletter-subscribe"
            >
              {subscriptionMutation.isPending ? "Subscribing..." : "Subscribe"}
            </Button>
          </form>
          
          <p className="text-sm text-muted-foreground mt-4">
            No spam, just stellar coffee content. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
