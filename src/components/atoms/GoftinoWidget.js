import Image from "next/image";

function GoftinoWidget() {
  return (
    <div className="fixed bottom-[30px] right-[30px] w-20 h-20 goftino-wakeup cursor-pointer hover:scale-110 transition-all duration-300 z-[1000]">
      <Image
        src="/images/goftino-widget.png"
        alt="goftino-widget"
        width={150}
        height={150}
        priority={true}
        className="w-[60px] h-[60px] rounded-full shadow-[0px_0px_7px_#00000070]"
      />
    </div>
  );
}

export default GoftinoWidget;
