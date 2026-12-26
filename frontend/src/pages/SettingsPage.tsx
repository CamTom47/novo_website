/** -------------------------MODULES------------------------- **/
import React from 'react'

/** -------------------------COMPONENTS------------------------- **/

import AdminPanel from "../components/AdminPanel"
import { useAdmin } from "../context/AdminContext";

/** -------------------------STYLES------------------------- **/

/** -------------------------INTERFACES------------------------- **/

const SettingsPage = (): React.JSX.Element => {
/** -------------------------STATE------------------------- **/
const { isAdminSubdomain } = useAdmin();


/** -------------------------FUNCTIONS------------------------- **/

/** -------------------------EFFECTS------------------------- **/

return (
<div className="h-full w-full">
    <AdminPanel isAdminSubdomain={isAdminSubdomain}></AdminPanel>
</div>
)
}
export default SettingsPage
