import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactCta() {
    const contactInfo = [
        {
            icon: MapPin,
            title: 'Our Location',
            text: '123-Nassua, New York',
        },
        {
            icon: Phone,
            title: 'Call Us',
            text: '+(123) 456 7890 98',
        },
        {
            icon: Mail,
            title: 'Email Us',
            text: 'themedemo@gmail.com',
        }
    ];

    return (
        <section className="bg-primary text-primary-foreground">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-3">
                    {contactInfo.map((info, index) => (
                        <div key={index} className="flex items-center gap-6 p-8 border-r border-white/20 last:border-r-0">
                            <info.icon className="h-10 w-10"/>
                            <div>
                                <h4 className="font-bold text-lg">{info.title}</h4>
                                <p className="text-sm">{info.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
