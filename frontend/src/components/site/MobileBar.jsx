export const MobileBar = () => (
  <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-bv-line bg-bv-paper p-3 lg:hidden" data-testid="mobile-sticky-bar">
    <a href="#consultation" className="btn btn-primary flex-1 px-3" data-testid="mobile-book-btn">Book a free consultation</a>
  </div>
);
