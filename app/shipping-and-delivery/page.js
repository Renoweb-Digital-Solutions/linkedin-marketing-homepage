const policyList = [
    {
        id: "A",
        point: "Once Product is shipped, we cannot change the number or address etc. In case of such scenario, Customer has to borne forward and reverse charges and again forward shipping charges."
    },
    {
        id: "B",
        point: "If an Order is returned due to wrong phone number or Pincode given on client/customer’s side, we shall not be liable and no refunds and/or cancellation shall be granted under such circumstance as well. We shall only re-ship the same with prior consent from the client/customer herein."
    },
    {
        id: "C",
        point: "Under the circumstance of any delay on the part of the courier services, which is beyond our control, we shall not be held liable for the same. However, we shall try our best to check on same and try our best to get the same delivered. "
    },
    {
        id: "D",
        point: "Under the circumstance, where the delivered product is received from your end in a damaged and poor condition, our customer support team will request additional evidence to begin the process of providing a replacement or credit for you. This evidence should include photographs, unedited un-boxing videos with no interruptions, product descriptions, and any other relevant materials, all submitted within 24 hours after the product's delivery. This information will be used to confirm that the item indeed arrived damaged, and upon inspection, we will proceed with issuing a refund."
    }


]

const ShippingAndDelivery = () => {
    return (
        <>
            <div className="mx-auto w-9/12 md:w-10/12 lg:w-6/12 py-5">
                <h1 className="text-center font-bold text-3xl my-20 text-gray-900">SHIPPING AND DELIVERY POLICY</h1>
                <p className='my-5 text-gray-700'>Renoweb herein provides your goodself with services that are explicitly ‘digital’ in nature and the same is exclusively delivered via online platform only. For physically deliverable products, we avail the services of ‘Swiggy-Genie’ within Kolkata and the services of ‘Blue-Dirt’, if the address is outside of Kolkata.

                    However, for the purpose of physical delivery and/or shipping of products, you are hereby agreed to be adhered to the below mentioned terms and conditions:
                </p>
                <ul className="pl-6 space-y-2 text-gray-700 mb-10">
                    {policyList.map((item, idx) => (
                        <li key={idx}><span className="font-bold">{item.id}. </span> {item.point}</li>
                    ))}
                </ul>
            </div>
        </>
    )
}

export default ShippingAndDelivery