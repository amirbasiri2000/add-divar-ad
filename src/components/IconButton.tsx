const IconButton = ({
  icon,
  hasBadge = true,
  onClick,
}: {
  icon: string;
  hasBadge?: boolean;
  onClick?: () => void;
}) => {
  return (
    <button
      onClick={onClick}
      className="relative hover:cursor-pointer bg-[#F4F7F9] size-14 rounded-[18px] flex items-center justify-center border border-[#EEEEF0]"
    >
      <div className="relative">
        <img src={icon || "/placeholder.svg"} alt="Notifications" />
        {hasBadge ? (
          <span className="absolute -right-1 -top-2 h-2 w-2 rounded-full bg-[#F25267]" />
        ) : null}
      </div>
    </button>
  );
};

export default IconButton;
