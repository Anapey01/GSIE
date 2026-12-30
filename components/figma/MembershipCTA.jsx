import Image from 'next/image';
import { MEMBERSHIP, SITE } from '@/lib/site';

const { contact } = MEMBERSHIP;
const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`;
const greeting = `Hello ${contact.name}, I would like to join the GhIE USTED Chapter.`;
const whatsapp = `https://wa.me/${contact.phone.replace(/\D/g, '')}?text=${encodeURIComponent(greeting)}`;

export default function MembershipCTA() {
  return (
    <section id="membership" className="bg-slate-100 pb-20 lg:pb-28">
      <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-[min(56vw,88svh)]">
        <Image
          src="/images/chapter/chapter-meeting.jpg"
          alt="Members at a chapter meeting, wearing Lacoste shirts that read Promoting Engineering Excellence"
          fill
          sizes="(max-width: 768px) 400px, (max-width: 1024px) 180vw, 100vw"
          className="settle object-cover object-[12%_50%] lg:object-[0%_40%]"
        />
      </div>

      <div className="grid-page relative">
        <div className="col-[2/14] mt-14 lg:col-[2/8] lg:mt-20">
          <h2 className="section-title">Become a member</h2>
          <p className="lead mt-7 max-w-[30rem]">
            Membership is open to engineering students at USTED. To register, message or call {contact.name}, the{' '}
            {contact.role.toLowerCase()}.
          </p>
          <p className="headline mt-7 text-[clamp(1.5rem,2.4vw,2.25rem)] tracking-[-0.02em]">
            <a href={tel} className="whitespace-nowrap transition-colors duration-300 hover:text-ghie-hover">
              {contact.phone}
            </a>
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a href={SITE.membershipUrl || whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary">
              {SITE.membershipUrl ? 'Sign up' : 'Message on WhatsApp'}
            </a>
            <a href={tel} className="link -my-2 inline-block py-2">
              Call {contact.name}
            </a>
          </div>
        </div>

        <div className="col-[2/14] mt-12 self-start bg-white p-7 sm:p-10 lg:col-[9/14] lg:-mt-36 lg:p-14">
          <p className="text-lg text-slate-600">Membership fee</p>
          <p className="headline mt-2 text-[clamp(2.75rem,5vw,4.75rem)] leading-none tracking-[-0.035em]">{MEMBERSHIP.fee}</p>
          <ul className="mt-9 lg:mt-14">
            {MEMBERSHIP.includes.map((item) => (
              <li key={item} className="border-t border-slate-200 py-4 text-lg font-medium last:pb-0">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
