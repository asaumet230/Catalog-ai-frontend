import { LucideIcon } from 'lucide-react';

interface DocsSectionProps {
  id: string;
  title: string;
  icon?: LucideIcon;
  children: React.ReactNode;
}

export function DocsSection({ id, title, icon: Icon, children }: DocsSectionProps) {
  return (
    <section id={id} className="scroll-mt-8">
      <div className="card-base p-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          {Icon && (
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500">
              <Icon className="w-6 h-6 text-white" />
            </div>
          )}
          <h2 className="text-3xl font-bold text-white">
            {title}
          </h2>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {children}
        </div>
      </div>
    </section>
  );
}
