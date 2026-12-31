import { useDispatch, useSelector } from 'react-redux';
import {
  clearFilters,
  selectFilteredRooms,
  setFilter,
} from '../redux/rooms/roomsSlice';

/**
 * Custom hook for room filtering via Redux.
 */
export function useFilter() {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.rooms.filters);
  const filteredRooms = useSelector(selectFilteredRooms);
  const allRooms = useSelector((state) => state.rooms.rooms);

  return {
    filters,
    filteredRooms,
    allRooms,
    updateFilter: (filterPatch) => dispatch(setFilter(filterPatch)),
    resetFilters: () => dispatch(clearFilters()),
  };
}
