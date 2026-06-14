interface LogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showName?: boolean;
  nameSize?: string;
}

const sizeMap = {
  xs: 'w-7 h-7',
  sm: 'w-9 h-9',
  md: 'w-11 h-11',
  lg: 'w-16 h-16',
  xl: 'w-24 h-24',
};

const Logo = ({ size = 'md', className = '', showName = false, nameSize = 'text-xl' }: LogoProps) => {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src="/images/logo/logo.jpg"
        alt="Unnmay Foundation"
        className={`${sizeMap[size]} object-contain flex-shrink-0`}
      />
      {showName && (
        <span className={`font-bold text-foreground ${nameSize} leading-tight`}>
          Unnmay Foundation
        </span>
      )}
    </div>
  );
};

export default Logo;
