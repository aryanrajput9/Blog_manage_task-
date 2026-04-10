import React from 'react'
import Themecontext from './Themecontext'
import Blogcontext from './Blogcontext'
import AuthContext from './AuthContext'

function MainContext({ children }) {
    return (
        <Themecontext>
            <Blogcontext>
                <AuthContext>
                    {children}
                </AuthContext>
            </Blogcontext>
        </Themecontext>
    )
}

export default MainContext
