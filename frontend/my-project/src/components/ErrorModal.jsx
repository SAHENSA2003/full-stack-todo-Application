import React from 'react'

const ErrorModal = ({ errorAlert }) => {
    return (
        <>
            <div className="fixed inset-0 z-40 min-h-full overflow-y-auto overflow-x-hidden transition flex items-center">
                <div
                    aria-hidden="true"
                    className="fixed inset-0 w-full h-full bg-black/50 cursor-pointer"
                ></div>
                <div className="relative w-full h-full cursor-pointer pointer-events-none transition my-auto p-4">
                    <div className="w-full flex justify-center py-2 bg-white cursor-default pointer-events-auto dark:bg-gray-800 absolute right-2 top-2 rounded-xl mx-auto max-w-sm">

                        <h4 className='italic text-red-400 '>{errorAlert} </h4>

                    </div>
                </div>
            </div>
        </>
    )
}

export default ErrorModal
