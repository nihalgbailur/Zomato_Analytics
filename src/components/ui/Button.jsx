export const Button = ({ children, variant = "primary", className = "", ...props }) => {
    const baseStyles = "px-4 py-2 rounded-lg font-medium transition-all duration-200 active:scale-95 flex items-center justify-center gap-2";
    const variants = {
        primary: "bg-zomato-red text-white hover:bg-red-600 shadow-md hover:shadow-lg shadow-zomato-red/30",
        secondary: "bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/20",
        outline: "border-2 border-zomato-red text-zomato-red hover:bg-zomato-red/10",
        ghost: "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5",
    };

    return (
        <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
};
