// components/quick-booking.tsx
import { Button } from "@/components/ui/button";

export function QuickBookings({ accessible = false }: { accessible?: boolean }) {
    return (
      <form className={`space-y-3 ${accessible ? 'text-white' : 'text-gray-900'}`}>
        {/* Reuse same fields, just change styling */}
        <input
          type="text"
          placeholder={accessible ? "Your name (and any accessibility needs)" : "Your name"}
          className={`w-full p-3 rounded ${accessible ? 'bg-white/20 placeholder-white/70 border-white/30' : 'bg-gray-50 border-gray-300'}`}
        />
        <input
          type="email"
          placeholder="Email"
          className={`w-full p-3 rounded ${accessible ? 'bg-white/20 placeholder-white/70 border-white/30' : 'bg-gray-50 border-gray-300'}`}
        />
        {accessible && (
          <select className="w-full p-3 rounded bg-white/20 text-white border-white/30" title="Accessibility Needs">
            <option>Accessibility Requirement</option>
            <option>Wheelchair User</option>
            <option>Mobility Aid</option>
            <option>Hearing Impaired</option>
            <option>Visual Impaired</option>
          </select>
        )}
        <Button
          variant={accessible ? "outline" : "secondary"}
          size="lg"
          className="w-full whitespace-nowrap"
        >
          {accessible ? "Request an accessible quote" : "Get a quote"}
        </Button>
      </form>
    )
  }