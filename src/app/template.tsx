/** Soft fade between pages. Re-mounts on every navigation; CSS only, so it never hides a page
 * while JavaScript loads. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page">{children}</div>
}
