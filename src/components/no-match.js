import React from 'react'

import { isBrowser } from 'react-device-detect'
import { Container } from 'semantic-ui-react'
import { Scrollbars } from 'react-custom-scrollbars'
import { Redirect } from 'react-router'

import {
  AppHeader,
  AppFooter,
  AppMain,
  ErrorDart,
  ErrorRabbit,
  urlWhoAmI
} from 'formula_one'

import { getOnce, isBusy } from '../utils/request'
import ServerBusy from './server-busy'
import main from '../css/app.css'
import blocks from '../css/no-match.css'

export default class NoMatch extends React.PureComponent {
  state= {
    whoAmI: null,
    userLoaded : false,
    serverBusy: false
  }
  setUser = () => {
    // userLoaded goes back to false so that a retry does not briefly look
    // like a logged-out user and redirect to login
    this.setState({ serverBusy: false, userLoaded: false })
    getOnce(urlWhoAmI())
      .then(res => {
        this.setState({
          whoAmI: res.data,
          userLoaded : true
        })
      })
      .catch(err => {
        // A busy or unreachable server says nothing about whether the user
        // is logged in, so do not send them to the login page for it
        this.setState({
          whoAmI: null,
          userLoaded : true,
          serverBusy: isBusy(err)
        })
      })
  }
  componentDidMount () {
    this.setUser()
  }
  render() {
    const { whoAmI, userLoaded, serverBusy } = this.state
    if (serverBusy) {
      return <ServerBusy onRetry={this.setUser} />
    }
    const creators = [
      {
        name: 'Dhruv Bhanushali',
        role: 'Mentor',
        link: 'https://dhruvkb.github.io/'
      },
      {
        name: 'Divyanshu Tiwari',
        role: 'Designer',
        link: 'https://github.com/clinckzone'
      },
      {
        name: 'Praduman Goyal',
        role: 'Frontend Developer',
        link: 'https://pradumangoyal.github.io'
      }
    ]
    return (
      <React.Fragment>
        {(whoAmI || !userLoaded)? (
          <React.Fragment>
            <div styleName='main.app'>
              <AppHeader mode='site' appName='links' userDropdown />
              <AppMain>
                <div styleName='main.app-main'>
                  <Scrollbars autoHide>
                    <div styleName='blocks.app-wrapper'>
                      <Container styleName='blocks.main'>
                        {isBrowser ? <ErrorDart /> : <ErrorRabbit />}
                      </Container>
                    </div>
                  </Scrollbars>
                </div>
              </AppMain>
              <AppFooter creators={creators} />
            </div>
          </React.Fragment>
        ) : (
          <Redirect
            to={`/auth/login?next=${window.location.pathname}${window.location.search}`}
          />
        )}
      </React.Fragment>
    )
  }
}
