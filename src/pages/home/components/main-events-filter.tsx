export default function MainEventsFilter() {
    return (
        <>
            <div className="flex w-full flex-col gap-2">
                <div className="flex w-full items-center gap-2">
                    <input
                        type="text"
                        placeholder="Buscar sala"
                        className="w-full rounded-sm border border-white px-4 py-2 text-white transition-all duration-500 hover:bg-white hover:text-black"
                    />
                </div>
                <div className="flex w-full gap-2">
                    <button className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm border border-white px-4 py-2 text-white transition-all duration-500 hover:bg-white hover:text-black">
                        VIP
                    </button>
                    <button className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm border border-white px-4 py-2 text-white transition-all duration-500 hover:bg-white hover:text-black">
                        Platino
                    </button>
                    <button className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm border border-white px-4 py-2 text-white transition-all duration-500 hover:bg-white hover:text-black">
                        Preferencial
                    </button>
                    <button className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm border border-white px-4 py-2 text-white transition-all duration-500 hover:bg-white hover:text-black">
                        Studio
                    </button>
                </div>
            </div>
        </>
    );
}
