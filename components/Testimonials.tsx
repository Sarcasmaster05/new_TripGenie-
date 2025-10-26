
import React from 'react';

const testimonials = [
  { name: 'Priya Sharma', location: 'Mumbai', text: "TripGenie planned my Kerala backwaters trip flawlessly. The hidden gems were truly magical!", img: "https://picsum.photos/id/1027/100/100" },
  { name: 'Rahul Verma', location: 'Delhi', text: "An amazing tool for exploring India. The itinerary for my Rajasthan tour was detailed and perfectly paced.", img: "https://picsum.photos/id/1005/100/100" },
  { name: 'Ananya Reddy', location: 'Hyderabad', text: "I used TripGenie for a solo trip to Himachal. Felt safe and well-guided. The hotel suggestions were spot on.", img: "https://picsum.photos/id/1011/100/100" },
  { name: 'Vikram Singh', location: 'Jaipur', text: "The AI is brilliant! It understood my budget and preferences perfectly for my trip to Goa.", img: "https://picsum.photos/id/1012/100/100" },
  { name: 'Sneha Patel', location: 'Ahmedabad', text: "From the temples of Tamil Nadu to the mountains of Uttarakhand, TripGenie has been my go-to planner.", img: "https://picsum.photos/id/1013/100/100" },
  { name: 'Arjun Gupta', location: 'Kolkata', text: "A must-have for anyone wanting to see the real India beyond the usual tourist spots. Highly recommended!", img: "https://picsum.photos/id/1014/100/100" },
];

const TestimonialCard: React.FC<{ name: string; location: string; text: string; img: string; }> = ({ name, location, text, img }) => (
    <div className="bg-white p-6 rounded-lg shadow-lg transform hover:-translate-y-2 transition-transform duration-300">
        <div className="flex items-center mb-4">
            <img src={img} alt={name} className="w-16 h-16 rounded-full mr-4 border-2 border-emerald-200" />
            <div>
                <p className="font-bold text-lg text-emerald-800">{name}</p>
                <p className="text-stone-500">{location}</p>
            </div>
        </div>
        <p className="text-stone-600 italic">"{text}"</p>
    </div>
);

const Testimonials: React.FC = () => {
    return (
        <section className="py-16 bg-stone-100">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-stone-800">What Our Travelers Say</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <TestimonialCard key={index} {...testimonial} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
