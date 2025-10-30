import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { View } from 'react-native'
import { WebView } from 'react-native-webview'
import HeaderScreen from '../../Components/HeaderScreen'
import WebViewPageStyle from './WebViewPageStyle'
import { setLoading } from '@/Store/Common/Common'
import { isAndroid } from '@/Utils/common-utils'

const WebViewPage = (props) => {
  const { title, link, fileName } = props.route.params
  const styles = WebViewPageStyle()
  const dispatch = useDispatch()

  const setLoadingAction = (isLoading) => {
    dispatch(setLoading.action({ isLoading }))
  }

  return (
    <View style={styles.container}>
      <HeaderScreen isShowBack={true} textContent={title} />
      <WebView
        originWhitelist={['*']}
        allowFileAccess={true}
        allowFileAccessFromFileURLs={true}
        allowUniversalAccessFromFileURLs={true}
        onLoadStart={() => {
          setLoadingAction(true)
        }}
        onLoadEnd={() => {
          setLoadingAction(false)
        }}
        source={
          isAndroid
            ? {
                uri: fileName
                  ? 'file:///android_asset/files/' + fileName
                  : link,
              }
            : fileName
            ? link
            : { uri: link }
        }
      />
    </View>
  )
}

export default WebViewPage
