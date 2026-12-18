/** -------------------------MODULES------------------------- **/
import React from 'react'

/** -------------------------COMPONENTS------------------------- **/

import AdminPanel from "../components/AdminPanel"
import { useAuth } from "@clerk/react"
import { useAdmin } from "../context/AdminContext";

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/

const SettingsPage = (): React.JSX.Element => {
/** -------------------------STATE------------------------- **/
const { isAdminSubdomain } = useAdmin();


/** -------------------------FUNCTIONS------------------------- **/

/** -------------------------EFFECTS------------------------- **/

return (
<div className="h-full">
    <AdminPanel isAdminSubdomain={isAdminSubdomain}></AdminPanel>
</div>
)
}
export default SettingsPage
