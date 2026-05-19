import { usePet } from '../context/PetContext';

export default function TopBar() {
  const { activePet } = usePet();

  return (
    <header className="glass-nav fixed top-0 w-full z-50">
      <div className="flex items-center justify-between h-16 px-5 max-w-2xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full overflow-hidden bg-surface-variant shrink-0 ring-2 ring-white/70">
            {activePet?.photo_url ? (
              <img
                src={activePet.photo_url}
                alt={activePet.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-surface-sage flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary" style={{ fontSize: '18px' }}>
                  pets
                </span>
              </div>
            )}
          </div>
          <div>
            <span className="text-[12px] font-semibold text-on-surface-variant uppercase tracking-[0.2em]">
              Pawlytics
            </span>
            <p className="text-[15px] font-semibold text-primary leading-tight">Care Studio</p>
          </div>
        </div>
        <button className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-surface-variant/60 transition-colors active:scale-95">
          <span className="material-symbols-outlined text-primary">notifications</span>
        </button>
      </div>
    </header>
  );
}
