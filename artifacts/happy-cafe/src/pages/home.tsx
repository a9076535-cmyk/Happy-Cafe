import React from 'react';
import { Hero3D } from '@/components/Hero3D';
import { motion } from 'framer-motion';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger 
} from '@/components/ui/accordion';

const imageModules = import.meta.glob('@/assets/images/*.png', { eager: true, as: 'url' });

function getImageUrl(name: string) {
  const path = `/src/assets/images/${name}.png`;
  return imageModules[path] || '';
}

const coffees = [
  { name: 'Espresso', desc: 'A concentrated shot of pure energy.', price: '$3.00', img: 'espresso' },
  { name: 'Americano', desc: 'Espresso diluted with hot water.', price: '$3.50', img: 'americano' },
  { name: 'Cappuccino', desc: 'Equal parts espresso, steamed milk, and foam.', price: '$4.50', img: 'cappuccino' },
  { name: 'Latte', desc: 'Espresso with lots of steamed milk and a light foam layer.', price: '$4.50', img: 'latte' },
  { name: 'Macchiato', desc: 'Espresso "stained" with a dash of frothy milk.', price: '$3.75', img: 'macchiato' },
  { name: 'Mocha', desc: 'Espresso with chocolate and steamed milk.', price: '$5.00', img: 'mocha' },
  { name: 'Flat White', desc: 'Espresso with velvety microfoam.', price: '$4.25', img: 'flat-white' },
  { name: 'Cold Brew', desc: 'Slow-steeped cold coffee.', price: '$4.50', img: 'cold-brew' },
  { name: 'Iced Latte', desc: 'Chilled espresso and milk over ice.', price: '$4.75', img: 'iced-latte' },
  { name: 'Affogato', desc: 'Vanilla ice cream drowned in hot espresso.', price: '$5.50', img: 'affogato' },
  { name: 'Cortado', desc: 'Equal parts espresso and steamed milk.', price: '$4.00', img: 'espresso' },
  { name: 'Lungo', desc: 'A long pull espresso.', price: '$3.50', img: 'americano' },
  { name: 'Ristretto', desc: 'A short, concentrated espresso shot.', price: '$3.00', img: 'espresso' },
  { name: 'Vienna Coffee', desc: 'Black coffee topped with whipped cream.', price: '$5.00', img: 'mocha' },
  { name: 'Irish Coffee', desc: 'Hot coffee with Irish whiskey and cream.', price: '$7.00', img: 'cappuccino' },
  { name: 'Vietnamese Coffee', desc: 'Dark roast with sweetened condensed milk.', price: '$5.50', img: 'iced-latte' },
  { name: 'Dalgona Coffee', desc: 'Whipped coffee over milk and ice.', price: '$6.00', img: 'latte' },
  { name: 'Bulletproof Coffee', desc: 'Blended with grass-fed butter and MCT oil.', price: '$6.00', img: 'flat-white' },
  { name: 'Turkish Coffee', desc: 'Unfiltered, finely ground coffee.', price: '$4.50', img: 'espresso' },
  { name: 'Nitro Cold Brew', desc: 'Cold brew infused with nitrogen gas.', price: '$5.50', img: 'cold-brew' }
];

const chefs = [
  { name: 'Ansh', title: 'Head Barista', bio: 'Master of latte art and coffee roasting.', img: 'chef-ansh' },
  { name: 'Shashi', title: 'Lead Roaster', bio: 'Selects the finest beans from around the world.', img: 'chef-shashi' },
  { name: 'Akansha', title: 'Pastry Chef', bio: 'Bakes the magical treats you love.', img: 'chef-akansha' },
  { name: 'Swati', title: 'Creative Barista', bio: 'Inventor of our signature seasonal drinks.', img: 'chef-swati' }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-serif text-2xl font-bold text-primary">Happy Cafe</span>
          <div className="space-x-6 text-sm font-medium">
            <a href="#menu" className="hover:text-primary transition-colors">Menu</a>
            <a href="#team" className="hover:text-primary transition-colors">Team</a>
            <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
          </div>
        </div>
      </nav>

      <Hero3D />

      <section id="menu" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-accent mb-4">Our Classics</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Every cup is a story waiting to be told.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {coffees.map((coffee, i) => (
            <motion.div 
              key={coffee.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 4) * 0.1 }}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all"
            >
              <div className="aspect-square bg-muted relative overflow-hidden">
                {getImageUrl(coffee.img) ? (
                  <img src={getImageUrl(coffee.img)} alt={coffee.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground italic bg-secondary/50">
                    <span className="font-serif text-2xl text-primary/40">{coffee.name[0]}</span>
                  </div>
                )}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-serif font-bold text-lg">{coffee.name}</h3>
                  <span className="text-primary font-bold">{coffee.price}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{coffee.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="team" className="py-24 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-accent mb-4">Meet the Artisans</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">The passion behind every pour.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {chefs.map((chef, i) => (
              <motion.div
                key={chef.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="w-48 h-48 mx-auto rounded-full bg-muted overflow-hidden mb-6 border-4 border-background shadow-lg relative">
                  {getImageUrl(chef.img) ? (
                    <img src={getImageUrl(chef.img)} alt={chef.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-primary/10">
                      <span className="font-serif text-4xl text-primary/40">{chef.name[0]}</span>
                    </div>
                  )}
                </div>
                <h3 className="font-serif font-bold text-xl">{chef.name}</h3>
                <p className="text-primary text-sm font-medium mb-3">{chef.title}</p>
                <p className="text-sm text-muted-foreground leading-relaxed px-4">{chef.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-24 px-6 max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-accent mb-4">Common Questions</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to know about Happy Cafe.</p>
        </div>
        
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-lg font-serif">What are your opening hours?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              We are open everyday from 7:00 AM to 8:00 PM. Weekends we close at 9:00 PM. We believe great coffee should be available whenever you need it.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger className="text-lg font-serif">Do you offer vegan options?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              Yes! We offer oat, almond, and soy milk alternatives, alongside a variety of vegan pastries baked fresh daily in our kitchen.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger className="text-lg font-serif">Is there free WiFi?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              Absolutely. We provide high-speed complimentary WiFi for all our guests. We love seeing remote workers and students enjoying our space.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger className="text-lg font-serif">Do you accept reservations?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              We operate on a first-come, first-served basis for small groups. For groups larger than 6, please contact us via WhatsApp ahead of time.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-5">
            <AccordionTrigger className="text-lg font-serif">Do you have a loyalty program?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              Yes, our Happy Beans program! Collect a stamp for every coffee. Your 10th coffee is on us, and you get a free pastry on your birthday.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-6">
            <AccordionTrigger className="text-lg font-serif">Do you offer catering or delivery?</AccordionTrigger>
            <AccordionContent className="text-muted-foreground text-base leading-relaxed">
              We offer office catering for local businesses, including fresh coffee boxes and pastry platters. For individual deliveries, find us on major delivery apps.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <footer className="bg-accent text-accent-foreground py-16 px-6 border-t border-border/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center relative z-10">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <h3 className="font-serif text-3xl font-bold mb-2 text-primary-foreground">Happy Cafe</h3>
            <p className="text-accent-foreground/70 text-sm">123 Coffee Lane, Brew District</p>
            <p className="text-accent-foreground/70 text-sm">Mon-Sun: 7am - 8pm</p>
          </div>
          
          <motion.a
            href="https://wa.me/918882765817"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
            animate={{ 
              boxShadow: ["0 0 0 0 rgba(37, 211, 102, 0.4)", "0 0 0 20px rgba(37, 211, 102, 0)"]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          >
            Chat with us on WhatsApp
          </motion.a>
        </div>
      </footer>
    </div>
  );
}