import { Head } from '@inertiajs/react';
import { MessageCircle, PackageCheck, ShoppingBasket, Truck } from 'lucide-react';
import { SiteFooter } from '@/components/casayur/site-footer';
import { SiteHeader } from '@/components/casayur/site-header';

export default function Pesanin() {
    const waNumber = '6283141267423';
    const waUrl = `https://wa.me/${waNumber}?text=Halo%20Casayur%2C%20saya%20ingin%20memesan%20belanjaan.`;

    const steps = [
        { icon: MessageCircle, title: 'Chat di WA', desc: 'Hubungi admin kami melalui WhatsApp.' },
        { icon: ShoppingBasket, title: 'Kirim List Pesanan', desc: 'Kirimkan daftar belanjaan Anda kepada admin.' },
        { icon: Truck, title: 'Pilih Metode', desc: 'Tentukan mau ambil sendiri atau delivery order.' },
        { icon: PackageCheck, title: 'Belanjaan Sampai', desc: 'Belanjaan sampai dengan baik dan segar di tangan Anda.' },
    ];

    return (
        <>
            <Head title="Pesanin - Belanja Langsung di Pasar" />
            <SiteHeader />
            <main className="min-h-screen bg-ink text-paper">
                <section className="mx-auto w-full max-w-[1200px] px-[clamp(20px,5vw,48px)] pt-32 pb-20 text-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                        BELANJA DIBANTU ADMIN
                    </p>
                    <h1 className="mx-auto mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                        Pesanin: belanja pasar langsung.
                    </h1>
                    <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-paper/70">
                        Kami membelanjakan langsung pesanan Anda ke pasar, memastikan kualitas terbaik dan kesegaran bahan terjaga sampai di depan pintu Anda.
                    </p>
                    <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-leaf px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-leaf-deep"
                    >
                        <MessageCircle className="h-5 w-5" aria-hidden="true" />
                        Pesan Sekarang di WhatsApp
                    </a>
                </section>

                <section className="bg-paper px-[clamp(20px,5vw,48px)] py-20 text-center text-ink">
                    <div className="mx-auto max-w-[1200px]">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
                            CARA PESAN
                        </p>
                        <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                            Cara mudah Pesanin.
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-ink">
                            Empat langkah singkat dari chat pertama sampai belanjaan tiba di dapur Anda.
                        </p>
                        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {steps.map((step, index) => (
                                <article
                                    key={step.title}
                                    className="rounded-3xl border border-line bg-surface p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-leaf hover:shadow-xl"
                                >
                                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-leaf/10 text-leaf">
                                        <step.icon className="h-7 w-7" aria-hidden="true" />
                                    </div>
                                    <span className="mt-4 block text-xs font-semibold uppercase tracking-[0.14em] text-muted-ink">
                                        Langkah {index + 1}
                                    </span>
                                    <h3 className="mt-2 font-display text-xl font-semibold text-ink">{step.title}</h3>
                                    <p className="mt-3 text-sm leading-relaxed text-muted-ink">{step.desc}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <SiteFooter />
        </>
    );
}
