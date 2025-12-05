export const Card = ({ children, className = "" }) => {
    return (
        <div className={`bg-white/80 dark:bg-black/50 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 ${className}`}>
            {children}
        </div>
    );
};
