import React from 'react'

const Category = () => {
    return (
        <div className="border-b border-gray-200 bg-white">
            <div className="max-w-7xl mx-auto flex gap-6 overflow-x-auto px-4 py-3 sm:gap-8 sm:px-6 sm:py-4">
                <div className="flex flex-col items-center gap-2 min-w-fit text-gray-900 border-b-2 border-gray-900 pb-2">
                    <span className="text-2xl">🏠</span><span className="text-xs">Toàn cảnh</span>
                </div>
                <div className="flex flex-col items-center gap-2 min-w-fit text-gray-500 pb-2">
                    <span className="text-2xl">🛖</span><span className="text-xs">Nhà mái vòm</span>
                </div>
                <div className="flex flex-col items-center gap-2 min-w-fit text-gray-500 pb-2">
                    <span className="text-2xl">🏖️</span><span className="text-xs">Ven biển</span>
                </div>
            </div>
        </div>

    )
}

export default Category
