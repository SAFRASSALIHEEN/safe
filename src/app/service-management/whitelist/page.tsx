'use client';

import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from "@/store";
import { AuthService } from "@/services/authService";
import { BlacklistService } from "@/services/blacklistSerivces/blacklistService";
import { CustomDialog } from "@/components/alerts/CustomDialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BlackNumber } from "@/models/blacklist_models/blacklistModel";
import { Edit, Trash, ChevronDown, ChevronLast, ChevronRight, ChevronFirst, ChevronLeft, ArrowUpDown, Plus } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, } from "@/components/ui/table"
import { Button } from "@/components/ui/button";
import DeleteAlertDialog from "@/components/alerts/CustomAlertDialog";
import { User } from "@/models/auth_models/userModel";
import { selectCurrentProduct } from "@/store/slices/auth/twoFactor.Slice";

import { VoisekWhiteNumber } from "@/models/whitelist_models/voisekWhitelistModel";
import { WhitelistService } from "@/services/whitelistServices/whitelistService";




export default function Home() {
  const currentProduct = useSelector(selectCurrentProduct);
  const currentTenantId: any = useSelector(selectCurrentProduct)?.tenant_id;
  const [phoneNumber, setpPhoneNumber] = useState("");
  const [description, setDescription] = useState("");
  const [updatePhoneNumber, setpUpdatePhoneNumber] = useState("");
  const [updateDescription, setUpdateDescription] = useState("");
  const [errors, setErrors] = useState<{ phoneNumber?: string; description?: string }>({});
  const [updateErrors, setUpdateErrors] = useState<{ phoneNumber?: string; description?: string }>({});
  const [search, setSearch] = useState<string>('');
  const [sort, setSort] = useState<string>('');
  const [pages, setPages] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const dispatch = useDispatch<AppDispatch>();
  const whitelistState = useSelector((state: RootState) => state.whitelist);
  const whitelistItems: VoisekWhiteNumber[] = whitelistState.items;
  const numberOptions = [5, 10, 15, 20];
  const [open, setOpen] = useState(false);
  const [openCreateBlacklist, setOpenCreateBlacklist] = useState(false);
  const [selectedItem, setSelectedItem] = useState<VoisekWhiteNumber | null>(null);


  const handleSelect = (value: number) => {
    setPageSize(value);
  };
  const handlePages = (value: any): void => {
    setPages(value);
  };
  const handleSort = (value: string): void => {
    setSort(value);
  };

  const handleSearch = (event: any) => {
    setSearch(event.target.value);
  }




  useEffect(() => {
    (async () => {

      await WhitelistService.getWhitelist(dispatch, currentTenantId, search, sort, pages, pageSize);
    })();
  }, [dispatch, search, sort, pages, pageSize]);



  const validateForm = () => {
    const newErrors: { phoneNumber?: string; description?: string } = {};

    if (!phoneNumber) newErrors.phoneNumber = 'Phone number is required';
    if (!description) newErrors.description = 'Description is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const validateUpdateForm = () => {
    const newErrors: { phoneNumber?: string; description?: string } = {};

    if (!updatePhoneNumber) newErrors.phoneNumber = 'Phone number is required';
    if (!updateDescription) newErrors.description = 'Description is required';

    setUpdateErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };



  const createWhiteList = async () => {

    if (validateForm()) {


      const body = {
        "tenant_id": currentTenantId,
        "phone_number": phoneNumber,
        "description": description
      }

      console.log(body);

      await WhitelistService.createWhitelist(body, currentTenantId,
        search, sort, pages, pageSize,
        dispatch).then((value) => {
          if (value?.success == true) {
            setOpenCreateBlacklist(false)
          }
        });
    }

  }

  const updateWhitelist = async (blackNumberID: number) => {

    if (validateUpdateForm()) {

      const body = {
        "phone_number": updatePhoneNumber,
        "description": updateDescription,
      }

      console.log(body);

      await WhitelistService.updateWhitelist(body, blackNumberID, dispatch,
        currentTenantId, search, sort, pages, pageSize).then((value) => {
          if (value?.success == true) {
            setOpen(false)
          }
        });
    }

  }

  const deleteWhiteList = async (blackNumberID: number) => {

    await WhitelistService.deleteWhitelist(blackNumberID, dispatch, currentTenantId,
      search, sort, pages, pageSize);
  }



  const handleItemClick = (item: VoisekWhiteNumber) => {
    setSelectedItem(item);
    setpUpdatePhoneNumber(item.phone_number)
    setUpdateDescription(item.description)
    setOpen(true);
  };

  const handleCloseDialog = () => {
    setOpen(false);
    setSelectedItem(null);
  };
  const handleCloseCreateBlacklist = () => {
    setOpenCreateBlacklist(false);
  };

  const handleOpenCreateBlacklist = () => {
    setOpenCreateBlacklist(true);
  };



  return (

    <div className="p-4 dark:bg-[#1E293B] bg-gray-50 text-black dark:text-white ">
      <div className="flex items-center justify-center mt-1 flex-col h-full">
        {/* Main Content Container */}
        <div className="w-full md:w-[90%] lg:w-[70%] xl:w-[98%] 2xl:w-[98%]">

          {/* Search and Add Button */}
          <div className="flex text-2xl md:ml-0 lg:ml-0 xl:ml-0 2xl:ml-0 ml-11 font-semibold text-center md:text-left">
            Whitelist
          </div>
          <div className="flex flex-col md:flex-row justify-between mt-5 items-center gap-4 mb-6">
            <Input type="text" value={search} onChange={handleSearch} placeholder="Search phone numbers..." className="w-full md:w-80 p-2 border bg-white border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7] focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
            <Button className="bg-[#3128B7] hover:bg-[#251E99] text-white font-semibold py-2 px-4 rounded-md shadow-md transition duration-300 ease-in-out w-full md:w-auto" onClick={() => handleOpenCreateBlacklist()}>
              Add new whitelist
              <Plus className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Blacklist Table */}
          <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm dark:border-gray-700">
            <Table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <TableHeader className="bg-gray-50 dark:bg-gray-800 sticky top-0 z-10"><TableRow>
                <TableHead className="px-6 py-3 text-left text-xs font-bold text-black uppercase tracking-wider dark:text-gray-100 w-[50px]">No</TableHead>
                <TableHead className="px-6 py-3 text-left text-xs font-bold text-black uppercase tracking-wider dark:text-gray-100">
                  <button onClick={() => handleSort("phone_number")} className="cursor-pointer flex items-center gap-1">
                    Phone number
                    <ArrowUpDown className="w-3 h-3 text-black dark:text-gray-100" />
                  </button>
                </TableHead>
                <TableHead className="px-6 py-3 text-left text-xs font-semibold text-black uppercase tracking-wider dark:text-gray-100">
                  <button onClick={() => handleSort("category")} className="cursor-pointer flex items-center gap-1">
                    Description
                  </button>
                </TableHead>
                <TableHead className="px-6 py-3 text-center text-xs font-semibold text-black uppercase tracking-wider dark:text-gray-100 w-[100px] md:w-[120px]">Option</TableHead>
              </TableRow></TableHeader>
              <TableBody className="bg-white divide-y divide-gray-200 dark:bg-gray-900 dark:divide-gray-700">
                {whitelistState.items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                      No whitelist entries found.
                    </TableCell>
                  </TableRow>
                ) : (
                  whitelistState.items.map((item, index) => (
                    <TableRow key={item.white_number_id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-150 ease-in-out">
                      <TableCell className="px-6 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">{index + 1}</TableCell>
                      <TableCell className="px-6 py-3 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{item.phone_number}</TableCell>
                      {/* --- MODIFIED TableCell for Description --- */}
                      <TableCell className="px-6 py-3 text-left text-sm text-gray-700 dark:text-gray-300">
                        {item.description}
                      </TableCell>
                      {/* --- END MODIFIED TableCell for Description --- */}
                      {/* --- UPDATED TableCell for Options --- */}
                      <TableCell className="px-6 py-3 whitespace-nowrap text-center text-sm font-medium w-[100px] md:w-[120px]">
                        <div className="flex items-center justify-center gap-2"> {/* Reduced gap slightly for compactness */}
                          <button
                            onClick={() => handleItemClick(item)}
                            className="p-2 rounded-md hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors duration-150 ease-in-out group" // Added group class for hover
                            aria-label="Edit"
                          >
                            <Edit
                              className="h-4 w-4 text-indigo-600 group-hover:text-indigo-700 dark:text-indigo-400 dark:group-hover:text-indigo-300" // Color change on hover
                            />
                          </button>
                          <span className="text-gray-300 dark:text-gray-600 font-normal">|</span> {/* Font-normal for divider */}
                          <DeleteAlertDialog
                            triggerButton={
                              <button
                                className="p-2 rounded-md hover:bg-red-100 dark:hover:bg-red-900 transition-colors duration-150 ease-in-out group" // Added group class for hover
                                aria-label="Delete"
                              >
                                <Trash
                                  className="h-4 w-4 text-red-600 group-hover:text-red-700 dark:text-red-400 dark:group-hover:text-red-300" // Color change on hover
                                />
                              </button>
                            }
                            actionButtonText="Delete"
                            title={`Delete whitelist`}
                            description={`Are you sure to delete phone number: ${item.phone_number} ?`}
                            onConfirm={() => deleteWhiteList(item.white_number_id)}
                          />
                        </div>
                      </TableCell>
                      {/* --- END UPDATED TableCell for Options --- */}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination Controls */}
          <div className="flex flex-col md:flex-row justify-between items-center w-full mt-6 p-4 bg-gray-100 border-1 dark:bg-gray-800 rounded-lg shadow-sm">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <p className="text-sm text-gray-700 dark:text-gray-300">Entries per page:</p>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex items-center justify-between gap-2 px-3 py-2 rounded-md border border-gray-300 bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-600">
                    {pageSize !== null ? pageSize : 'Select a Number'}
                    <ChevronDown className="ml-2 h-4 w-4 text-gray-500 dark:text-gray-400" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white border border-gray-200 rounded-md shadow-lg dark:bg-gray-800 dark:border-gray-700">
                  {numberOptions.map((number) => (
                    <DropdownMenuItem key={number} onSelect={() => handleSelect(number)} className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                      {number}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="text-sm text-gray-700 dark:text-gray-300">
                {whitelistState.items.length === 0 ? 0 : (pages - 1) * pageSize + 1}-{(pages - 1) * pageSize + whitelistState.items.length} of {whitelistState.count}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handlePages(1)}
                  disabled={pages === 1}
                  className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                  aria-label="First page"
                >
                  <ChevronFirst className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                </button>
                <button
                  onClick={() => handlePages(pages - 1)}
                  disabled={pages === 1}
                  className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                </button>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{whitelistState.currentPage} of {whitelistState.numPages}</span>
                <button
                  onClick={() => handlePages(pages + 1)}
                  disabled={pages === whitelistState.numPages}
                  className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                  aria-label="Next page"
                >
                  <ChevronRight className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                </button>
                <button
                  onClick={() => handlePages(whitelistState.numPages)}
                  disabled={pages === whitelistState.numPages}
                  className="h-8 w-8 bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-150 ease-in-out"
                  aria-label="Last page"
                >
                  <ChevronLast className="text-gray-700 dark:text-gray-300 h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Update Blacklist Dialog */}
      {selectedItem && (
        <CustomDialog
          open={open}
          onOpenChange={handleCloseDialog}
          title="Update whitelist number"
          description={`You are updating whitelist number: ${selectedItem.phone_number}`}
          footer={
            <>
              <Button variant="outline" onClick={handleCloseDialog} className="px-4 py-2 text-sm font-medium rounded-md border border-gray-300 text-gray-700 dark:text-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700">
                Cancel
              </Button>
              <Button onClick={() => updateWhitelist(selectedItem.white_number_id)} variant="default" className="bg-[#3128B7] hover:bg-[#251E99] text-white font-semibold py-2 px-6 rounded-md">
                Update
              </Button>
            </>
          }
        >
          <div className="grid gap-6 p-4">
            <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_3fr] md:items-center">
              <Label htmlFor="phone_number" className="text-left md:text-right font-medium text-gray-700 dark:text-gray-300">
                Phone number
              </Label>
              <Input
                id="phone_number"
                placeholder={selectedItem.phone_number}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7] focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                value={updatePhoneNumber}
                onChange={(e) => setpUpdatePhoneNumber(e.target.value)}
              />
              {updateErrors.phoneNumber && <span className="text-red-500 text-xs mt-1 col-span-full md:col-start-2">{updateErrors.phoneNumber}</span>}
            </div>

            <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_3fr] md:items-center">
              <Label htmlFor="category" className="text-left md:text-right font-medium text-gray-700 dark:text-gray-300">
                Description
              </Label>
              <Input
                id="phone_number"
                placeholder={selectedItem.description}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7] focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                value={updateDescription}
                onChange={(e) => setUpdateDescription(e.target.value)}
              />
              {updateErrors.description && <span className="text-red-500 text-xs mt-1 col-span-full md:col-start-2">{updateErrors.description}</span>}


            </div>
          </div>
        </CustomDialog>
      )}

      {/* Create Blacklist Dialog */}
      <CustomDialog
        open={openCreateBlacklist}
        onOpenChange={handleCloseCreateBlacklist}
        title="Add new whitelist"
        description="Fill the following to add a new whitelist number"
        footer={
          <>
            <Button variant="outline" onClick={handleCloseCreateBlacklist} className="px-4 py-2 text-sm font-medium rounded-md border border-gray-300 text-gray-700 dark:text-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700">
              Cancel
            </Button>
            <Button variant="default" className="bg-[#3128B7] hover:bg-[#251E99] text-white font-semibold py-2 px-6 rounded-md" onClick={() => createWhiteList()}>
              Add
            </Button>
          </>
        }
      >
        <div className="grid gap-6 p-4">
          <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_3fr] md:items-center">
            <Label htmlFor="phoneNumber" className="text-left md:text-right font-medium text-gray-700 dark:text-gray-300">
              Phone number
            </Label>
            <Input
              id="phoneNumber"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7] focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              value={phoneNumber}
              onChange={(e) => setpPhoneNumber(e.target.value)}
            />
            {errors.phoneNumber && <span className="text-red-500 text-xs mt-1 col-span-full md:col-start-2">{errors.phoneNumber}</span>}
          </div>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_3fr] md:items-center">
            <Label htmlFor="description" className="text-left md:text-right font-medium text-gray-700 dark:text-gray-300">
              Description
            </Label>
            <Input
              id="description"
              type="text"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#3128B7] focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            {errors.description && <span className="text-red-500 text-xs mt-1 col-span-full md:col-start-2">{errors.description}</span>}

          </div>

        </div>
      </CustomDialog>
    </div>

  );
}