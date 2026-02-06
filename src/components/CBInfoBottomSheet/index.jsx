// import { useRef, useMemo } from 'react'
// import { View, Text, TouchableOpacity } from 'react-native'
// import BottomSheet from '@gorhom/bottom-sheet'

// export default function InfoBottomSheet({ isOpen, onClose }) {
//   const sheetRef = useRef(null)
//   const snapPoints = useMemo(() => ['50%'], [])

//   return (
//     <BottomSheet
//       ref={sheetRef}
//       index={isOpen ? 0 : -1}
//       snapPoints={snapPoints}
//       enablePanDownToClose
//       onClose={onClose}
//     >
//       <View style={{ padding: 16 }}>
//         <View
//           style={{
//             flexDirection: 'row',
//             justifyContent: 'space-between',
//             alignItems: 'center',
//           }}
//         >
//           <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Informações</Text>

//           <TouchableOpacity onPress={onClose}>
//             <Text style={{ fontSize: 18 }}>✕</Text>
//           </TouchableOpacity>
//         </View>

//         <Text style={{ marginTop: 16 }}>
//           Aqui vai sua mensagem explicativa.
//         </Text>
//       </View>
//     </BottomSheet>
//   )
// }
