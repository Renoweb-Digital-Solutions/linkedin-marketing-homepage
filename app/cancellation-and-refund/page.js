const policyList = [
    {
        id: "A",
        point: "In the event of the existence of any prior cancellation policy that is subjected to the service agreement in respect to individual clients and/or customers, such clause shall prevail over any terms and/or conditions in pertinent to cancellation as stated hereunder."
    },
    {
        id: "B",
        point: "As our services as provided to the clients are expressly digital projects, subject to necessary service agreement, in nature, the same shall only be processed for cancellation, be it partial or whole in nature, under the sole condition that the individual client/customer is providing us with a notice intending such cancellation of projects prior 45 days of such intended cancellation."
    },
    {
        id: "C",
        point: "In event of completion of any part-project prior of such 45 days notice, the client/customer shall be accounted for such part-project and necessary payment in due accordance shall be made to us and/or the same shall be deducted from the advance amount paid by such client/customer, if any."
    }


]

const CancellationAndRefund = () => {
    return (
        <>
            <div className="mx-auto w-9/12 md:w-10/12 lg:w-6/12 py-5">
                <h1 className="text-center font-bold text-3xl my-20 text-gray-900">CANCELLATION AND REFUND POLICY</h1>
                <p className='my-5 text-gray-700'>Renoweb herein provides your goodself with services that are explicitly ‘digital’ in nature. Hence, The refund policy shall be subjected to the service agreement in respect to individual clients respectively but  in the event of cancellation and/or part cancellation of any services, you are hereby agreed to be adhered to the same in due accordance to the terms as mentioned below:
                </p>
                <h2 className="text-lg my-5 font-semibold text-gray-800">Cancellation</h2>
                <ul className="pl-6 space-y-2 text-gray-700">
                    {policyList.map((item, idx) => (
                        <li key={idx}><span className="font-bold">{item.id}. </span> {item.point}</li>
                    ))}
                </ul>
                <h2 className="text-lg my-5 font-semibold text-gray-800">Refund</h2>
                <p className="mb-10">The refund policy of Renoweb shall be solely subjected to the unique/particular/individual Service Agreement executed by and between an individual client/customer and Renoweb and all the aspects of refund shall be governed by such clauses of such service agreement only.
                </p>
            </div>
        </>
    )
}

export default CancellationAndRefund