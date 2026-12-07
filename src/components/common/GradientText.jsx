const GradientText = ({ children, className = '' }) => {
  return (
    <span className={`gradient-text animate-gradient-flow ${className}`}>
      {children}
    </span>
  );
};

export default GradientText;
