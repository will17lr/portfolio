const DateBadge = ({ start, end }: { start: string; end: string }) => {
  return (
    <span
      className="
        inline-flex
        w-fit
        max-w-full
        shrink-0
        flex-col
        items-center
        justify-center
        rounded-full
        bg-blue-100
        px-3
        py-1.5
        text-center
        text-sm
        font-medium
        leading-tight
        text-blue-700
        lg:flex-row
        lg:px-4
        lg:py-2 
        lg:whitespace-nowrap
      "
    >
      <span className="whitespace-nowrap">{start}</span>
      <span className="hidden lg:inline">&nbsp;–&nbsp;</span>
      <span className="whitespace-nowrap">{end}</span>
    </span>
  );
};

export default DateBadge;
