import { memo, type ReactElement } from "react"

type tabsT = {
    displayName: string,
    value: string
}

type propsT = {
    currentTab: string
    tabs: tabsT[],
    onTabChange: (tab:string)=> void,
    children: ReactElement,
}

const Tabs = ({currentTab, tabs, onTabChange, children}: propsT) => {
    return (
        <>
            <div style={{display:'flex', gap:'0.5rem', marginTop: '10px'}}>
                {
                    tabs.map(tab => {
                        const active = tab.value == currentTab
                        return (<button 
                            style={{...buttonStyle, fontWeight: active ? 700: 500, borderBottom: active? '2px solid #007bff' : '2px solid transparent' }} 
                            key={tab.value} 
                            onClick={_=>onTabChange(tab.value)}
                        >
                            {tab.displayName}
                        </button>)})
                }
            </div>
            <div style={{paddingTop: '6px'}}> {children}</div>
           
        </>
        
        
    )
}

const buttonStyle = {
    border: 'none',
    padding: '6px 12px',
    background: "transparent"

}
export default memo(Tabs);