interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export const PageHeader = ({ title, subtitle }: PageHeaderProps) => {
  return (
    <div className="bg-gradient-to-r from-[#0088cc] to-[#0066aa] p-4 md:p-8">
      <div className="flex items-center gap-3 md:gap-4">
        <div className="w-12 h-12 md:w-16 md:h-16 bg-white/20 backdrop-blur-sm rounded-xl md:rounded-2xl flex items-center justify-center shadow-xl">
          <span className="text-2xl md:text-3xl font-bold text-white">Q</span>
        </div>
        <div>
          <h1 className="text-xl md:text-3xl font-bold text-white mb-1">
            {title}
          </h1>
          <p className="text-blue-100 text-xs md:text-sm">{subtitle}</p>
        </div>
      </div>
    </div>
  );
};
