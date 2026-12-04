import {useState} from 'react';
import {TEAM_MEMBERS, TeamMember} from '../data/catalog';

function MemberCard({member}: {member: TeamMember}) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group p-5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 transition-all duration-200 hover:-translate-y-0.5 flex flex-col">
      <div className="flex items-center gap-3.5 mb-4">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-slate-50 border border-slate-200 shrink-0">
          {!imgError ? (
            <img
              src={member.photoUrl}
              alt={`Foto profil ${member.name}, ${member.role} di Venture Design`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div
              className={`w-full h-full ${member.accentBgClass} text-white font-bold text-lg flex items-center justify-center`}
              aria-hidden="true"
            >
              {member.initials}
            </div>
          )}
        </div>

        <div className="min-w-0">
          <span className={`block text-xs font-semibold mb-1 ${member.accentTextClass}`}>
            XI DKV &middot; Kelompok 2
          </span>
          <h3 className="text-base font-bold text-[#0F172A] leading-snug">{member.name}</h3>
        </div>
      </div>

      <div className="text-xs font-semibold text-[#334155] mb-3">{member.role}</div>

      <p className="text-xs sm:text-sm text-[#334155] leading-relaxed mt-auto pt-3 border-t border-slate-100">
        {member.focus}
      </p>
    </article>
  );
}

export default function TeamSection() {
  return (
    <section id="anggota-tim" className="bg-white py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#16A34A] uppercase mb-2">
            Profil Anggota Kelompok 2 &bull; Kelas XI DKV
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
            Tim Kreatif di Balik Karya Venture Design
          </h2>
          <p className="text-sm sm:text-base text-[#334155] mt-2 leading-relaxed">
            Dikerjakan secara kolaboratif oleh lima siswa jurusan Desain Komunikasi Visual dengan
            pembagian peran desain, pra-cetak, produksi merchandise, dan layanan klien.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {TEAM_MEMBERS.map((member) => (
            <MemberCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
